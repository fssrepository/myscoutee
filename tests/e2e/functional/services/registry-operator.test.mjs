import assert from 'node:assert/strict';
import test from 'node:test';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { apiError, batchPath, checkSignature, digest, message, readIdentity, revenuePath } from './registry-protocol.mjs';
import { draft, leaderboard, operators, path } from './registry-operator.mjs';

test('approved operators link deployments, revoke tokens and retain earlier leaderboard pages', async t => {
  const { register, submit, conflict, page, http, restart, dir } = await operators(t);
  const a = await register();
  const b = await register();
  const c = await register();
  const company = draft('Alpha Cooperative');
  const json = a.request('claim', company);
  await apiError(http.post(path, { json: { ...json, deployment_id: b.id }, expectedStatus: 401 }), 'invalid_signature');
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(join(dir, 'registry.db'));
  try {
    db.exec(`CREATE TRIGGER fail_operator_network_state_insert BEFORE INSERT ON operator_network_state_rows
      BEGIN SELECT RAISE(ABORT, 'forced operator state failure'); END`);
    await apiError(http.post(path, { json, expectedStatus: 500 }), 'internal_error');
    for (const table of ['operator_audit_events', 'operator_network_state_rows', 'operator_action_nonces',
      'operator_claim_verification_submissions', 'operator_claim_status']) {
      assert.equal(db.prepare('SELECT count(*) AS n FROM ' + table).get().n, 0, table);
    }
    db.exec('DROP TRIGGER fail_operator_network_state_insert');
  } finally { db.close(); }
  const claim = await submit(json);
  assert.equal(claim.claim_state, 'pending-review');
  await conflict(a.request('issue-client-token', { token_ttl_seconds: 600 }), 'operator_claim_required');
  await a.approve();
  const retry = await http.post(path, { json: a.request('claim', { ...company, idempotency_key: json.idempotency_key }) });
  assert.deepEqual(retry.data.receipt, claim);
  assert.equal(retry.data.duplicate, true);
  await conflict(a.request('claim', { ...draft('Other Company'), idempotency_key: json.idempotency_key }), 'idempotency_conflict');
  await conflict(a.request('claim', { ...company, nonce: json.nonce }), 'replay_conflict');
  const beta = await b.claim('Beta Cooperative');
  const gamma = await c.claim('Gamma Cooperative');
  const params = { through_period: '2026-06', limit: 1 };
  const initial = await page(params);
  const revoked = await a.issue();
  await a.act('revoke-client-token', { token_id: revoked.token_id });
  await conflict(b.request('redeem-client-token', { client_token: revoked.client_token }), 'client_token_revoked');
  const token = await a.issue();
  const linked = await b.act('redeem-client-token', { client_token: token.client_token });
  assert.ok(linked.link_id);
  assert.equal(linked.group_id, claim.group_id);
  assert.equal(linked.related_deployment_id, a.id);
  const state = new DatabaseSync(join(dir, 'registry.db'), { readOnly: true });
  try {
    const row = state.prepare('SELECT * FROM operator_network_state_rows WHERE audit_index=?').get(linked.audit_index);
    assert.partialDeepStrictEqual({ ...row }, { deployment_id: b.id, related_deployment_id: a.id,
      effective_group_id: claim.group_id, link_id: linked.link_id });
    assert.equal(state.prepare('SELECT count(*) AS n FROM operator_network_state_rows').get().n, linked.audit_index);
  } finally { state.close(); }
  const after = await page(params);
  assert.deepEqual(await page(params), after);
  const groups = leaderboard + '/groups/' + claim.group_id + '/deployments';
  const members = await page(params, groups);
  assert.ok(members.next_cursor && after.next_cursor);
  const rows = (await page()).items;
  assert.equal(rows.length, 2);
  assert.equal(rows.find(r => r.group_id === claim.group_id).deployment_count, 2);
  const bad = after.next_cursor.slice(0, 5) + '!' + after.next_cursor.slice(6);
  await apiError(http.get(leaderboard, { params: { cursor: bad }, expectedStatus: 400 }), 'invalid_cursor');
  await apiError(http.get(leaderboard, {
    params: { cursor: after.next_cursor, view: 'unclaimed' }, expectedStatus: 400
  }), 'invalid_cursor');
  await a.act('revoke-client-token', { token_id: token.token_id });
  await conflict(c.request('redeem-client-token', { client_token: token.client_token }), 'client_token_revoked');
  await b.act('revoke-group-link', { link_id: linked.link_id });
  await restart();
  const frozen = async (first, target = leaderboard) => {
    const rows = [...first.items];
    let cursor = first.next_cursor;
    while (cursor) {
      const next = await page({ ...params, cursor }, target);
      assert.deepEqual(next.snapshot, first.snapshot);
      assert.equal(next.items.length, 1);
      rows.push(...next.items);
      assert.ok(rows.length <= 3);
      cursor = next.next_cursor;
    }
    return rows;
  };
  assert.deepEqual((await frozen(members, groups)).map(r => r.deployment_id).sort(), [a.id, b.id].sort());
  assert.equal((await frozen(initial)).length, 3);
  assert.equal((await frozen(after)).length, 2);
  const fresh = await page();
  assert.deepEqual(fresh.items.map(r => r.group_id).sort(), [claim.group_id, beta.group_id, gamma.group_id].sort());
  assert.ok(fresh.items.every(r => r.deployment_count === 1));
  await b.act('deactivate-deployment');
  assert.equal((await b.status()).verification_status, 'WITHDRAWN');
  assert.ok(!(await page({ view: 'unclaimed' })).items.some(r => r.row_id === b.id));
  await b.act('reactivate-deployment');
  assert.ok((await page({ view: 'unclaimed' })).items.some(r => r.row_id === b.id));
});

test('a redeemed token copies the approved private submission for a new independent review', async t => {
  const { register, conflict, http, restart, page, submit, dir, stop, rejected, run } = await operators(t);
  const issuer = await register();
  const target = await register();
  const other = await register();
  const original = await issuer.claim('First Cooperative');
  await issuer.approve();
  const old = await issuer.issue();
  const replacement = await issuer.claim('Second Cooperative');
  assert.equal(original.group_id, replacement.group_id);
  // An unrelated CLI commit forces the running server to recheck the last
  // review, which now belongs to the superseded claim.
  const input = JSON.stringify({
    protocol_version: '1', publication_id: randomUUID(), kind: 'GENERAL', severity: 'NOTICE',
    published_at: new Date(Date.now() - 60000).toISOString().slice(0, 19) + 'Z',
    title_key: 'operator.notice.title', body_key: 'operator.notice.body', links: []
  });
  assert.equal(JSON.parse(run(['publish-announcement', '--file', '-'], { input })).duplicate, false);
  assert.partialDeepStrictEqual(await issuer.status(), {
    claim_action_id: replacement.action_id, verification_status: 'PENDING_REVIEW'
  });
  await issuer.approve();
  await conflict(target.request('redeem-client-token', { client_token: old.client_token }), 'operator_claim_required');
  const { client_token } = await issuer.issue();
  const req = target.request('redeem-client-token', { client_token });
  const receipt = await submit(req);
  assert.partialDeepStrictEqual(receipt, { source_claim_action_id: replacement.action_id, related_deployment_id: issuer.id,
    claim_state: 'pending-review', group_id: replacement.group_id });
  assert.ok(receipt.source_private_record_hash && !receipt.link_id);
  assert.partialDeepStrictEqual(target.detail(), draft('Second Cooperative'));
  assert.equal((await target.status()).verification_status, 'PENDING_REVIEW');
  await conflict(target.request('issue-client-token', { token_ttl_seconds: 300 }), 'operator_claim_required');
  await conflict(other.request('redeem-client-token', { client_token }), 'client_token_used');
  await restart();
  const repeat = target.request('redeem-client-token', { client_token, idempotency_key: req.idempotency_key });
  const retry = (await http.post(path, { json: repeat })).data;
  assert.equal(retry.duplicate, true);
  assert.deepEqual(retry.receipt, receipt);
  await target.approve();
  assert.equal((await page()).items[0].label, 'Second Cooperative');
  await target.act('deactivate-deployment');
  assert.equal((await target.status()).verification_status, 'WITHDRAWN');
  assert.partialDeepStrictEqual((await page()).items[0], { deployment_count: 1, claim_state: 'approved', label: 'Second Cooperative' });
  await stop();
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(join(dir, 'registry.db'));
  try {
    const row = db.prepare('SELECT * FROM operator_claim_verification_submissions WHERE claim_action_id=?').get(receipt.action_id);
    const changed = 'Changed address';
    const hash = digest(message('operator-claim-private-record', row.claim_action_id, row.deployment_id, row.group_id,
      row.payload_hash, row.legal_name, row.registration_number, row.jurisdiction, changed, row.website, row.verification_contact_name,
      row.verification_contact_role, row.verification_contact_email, Boolean(row.authority_attested), row.operator_avatar_url, row.submitted_at));
    db.exec('DROP TRIGGER operator_claim_verification_no_update');
    db.prepare('UPDATE operator_claim_verification_submissions SET registered_address=?, private_record_hash=? WHERE claim_action_id=?')
      .run(changed, hash, receipt.action_id);
    db.prepare('UPDATE operator_claim_status SET private_record_hash=? WHERE deployment_id=?').run(hash, target.id);
    rejected([], /does not match its approved source/);
    db.exec('DROP TRIGGER operator_audit_events_no_update');
    db.prepare('UPDATE operator_audit_events SET source_claim_action_id=? WHERE action_id=?')
      .run('opa_' + 'f'.repeat(32), receipt.action_id);
    rejected([], /audit hash verification failed/);
  } finally { db.close(); }
});

test('settlements preserve the signed beneficiary list across eligibility changes and later admissions', async t => {
  const server = await operators(t);
  const { register, http, cli, scope, restart, rejected } = server;
  const { key, registry_key_id } = await readIdentity(server);
  const owner = await register();
  const later = await register();
  const claim = await owner.claim('Settlement Cooperative');
  const subject = await owner.approve();
  const period = '2026-06';
  const currency = 'USD';
  await http.post(batchPath, { json: owner.client.qualified(owner.id, period, 600000), expectedStatus: 201 });
  const row = { currency_code: currency, fraction_digits: 2, captured_minor: 10000, refunded_minor: 0,
    net_minor: 10000, commission_basis_minor: 10000, estimated_commission_minor: 500, payment_count: 1 };
  await http.post(revenuePath, { json: owner.client.revenue(owner.id, period + '-30', [row]), expectedStatus: 201 });
  const calculate = () => cli('calculate-settlement', '--period', period, '--currency', currency);
  const result = calculate();
  const r = result.receipt;
  assert.equal(result.duplicate, false);
  assert.partialDeepStrictEqual(r, { network_commission_pool_minor: 500, ttm_commission_basis_minor: 10000,
    recent_three_month_average_minor: 3333, valuation_adjustment_basis_points: 2500,
    effective_valuation_multiplier_basis_points: 37500, indicative_network_value_minor: 37500, valuation_is_non_binding: true });
  assert.equal(r.allocations.length, 2);
  assert.equal(r.allocations.reduce((n, a) => n + a.network_pool_allocation_minor, 0), 500);
  assert.equal(r.allocations.reduce((n, a) => n + a.indicative_value_allocation_minor, 0), 37500);
  checkSignature(key, r.signature, 'settlement-receipt', r.settlement_hash, r.ledger_index, r.entry_hash, r.previous_entry_hash,
    scope, registry_key_id);
  assert.deepEqual(calculate(), { ...result, duplicate: true });
  async function history({ id, client }, { include = false, limit = 20, cursor } = {}) {
    const target = '/v1/settlements/query';
    const query_id = randomUUID();
    const after_period = cursor?.next_after_period ?? '';
    const after_settlement_id = cursor?.next_after_settlement_id ?? '';
    const json = client.signed(target, { deployment_id: id, query_id, idempotency_key: query_id,
      currency_code: currency, from_period: period, through_period: period,
      include_superseded: include, limit, after_period, after_settlement_id },
    message('settlement-query-payload', currency, period, period, include, limit, after_period, after_settlement_id));
    delete json.idempotency_key;
    const { data } = await http.post(target, { json });
    checkSignature(key, data.signature, 'settlement-query-response', '1', scope, id, query_id, data.query_hash, data.items_hash,
      data.next_after_period, data.next_after_settlement_id, data.generated_at, registry_key_id);
    return data;
  }
  const { items } = await history(owner);
  assert.equal(items.length, 1);
  assert.partialDeepStrictEqual(items[0], { settlement_id: r.settlement_id, beneficiary_type: 'OPERATOR_GROUP', beneficiary_id: claim.group_id });
  const base = [...subject, '--actor-id', 'registry-review', '--decision-reference', 'case:eligibility'];
  const suspend = ['suspend-operator-claim', ...base, '--idempotency-key', randomUUID(), '--reason-code', 'review'];
  const reinstate = ['reinstate-operator-claim', ...base, '--idempotency-key', randomUUID()];
  rejected(reinstate, /eligibility|suspend|conflict/i);
  const suspended = cli(...suspend);
  assert.partialDeepStrictEqual(suspended.receipt, { eligibility_index: 1, reason_code: 'review', decision: 'suspend' });
  assert.equal((await owner.status()).eligibility_status, 'suspended');
  await restart();
  assert.deepEqual(cli(...suspend), { ...suspended, duplicate: true });
  rejected([...suspend.slice(0, -1), 'changed'], /conflict|idempotency|reason/i);
  const restored = cli(...reinstate);
  assert.equal(restored.receipt.previous_eligibility_hash, suspended.receipt.eligibility_hash);
  assert.equal((await owner.status()).eligibility_status, 'active');
  assert.deepEqual(cli(...reinstate), { ...restored, duplicate: true });
  const { client_token } = await owner.issue();
  await later.act('redeem-client-token', { client_token });
  await later.approve();
  await restart();
  assert.deepEqual((await history(owner)).items, items);
  assert.deepEqual((await history(later)).items, []);

  const revised = calculate();
  assert.equal(revised.duplicate, false);
  assert.partialDeepStrictEqual(revised.receipt, { revision: 2, supersedes_settlement_id: r.settlement_id });
  const latest = revised.receipt.settlement_id;
  assert.deepEqual((await history(owner)).items.map(item => item.settlement_id), [latest]);
  const first = await history(owner, { include: true, limit: 1 });
  assert.equal(first.items.length, 1);
  assert.equal(first.next_after_period, period);
  assert.equal(first.next_after_settlement_id, first.items[0].settlement_id);
  await restart();
  const second = await history(owner, { include: true, limit: 1, cursor: first });
  assert.equal(second.items.length, 1);
  assert.ok(!second.next_after_period && !second.next_after_settlement_id);
  assert.deepEqual([first.items[0].settlement_id, second.items[0].settlement_id], [r.settlement_id, latest].sort());
  assert.deepEqual((await history(later, { include: true })).items.map(item => item.settlement_id), [latest]);
  assert.deepEqual(calculate(), { ...revised, duplicate: true });

  // Replacing a claim retires its previous eligibility decision. The new
  // direct eligibility row must still exist, even before its first review.
  const replacement = await owner.claim('Replacement Cooperative');
  assert.equal((await owner.status()).claim_action_id, replacement.action_id);
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(join(server.dir, 'registry.db'));
  try {
    assert.equal(db.prepare('DELETE FROM operator_claim_eligibility_current WHERE deployment_id = ? AND claim_action_id = ?')
      .run(owner.id, replacement.action_id).changes, 1);
  } finally { db.close(); }
  await apiError(http.get('/healthz', { expectedStatus: 503 }), 'registry_unavailable');
});

test('a leaderboard cursor retains the review and membership at the first page', async t => {
  const { register, page, restart } = await operators(t);
  const a = await register();
  const b = await register();
  const first = await a.claim('North Cooperative');
  const second = await b.claim('South Cooperative');
  const initial = await page({ limit: 1 });
  assert.equal(initial.items[0].claim_state, 'pending-review');
  const [unseen, group_id] = initial.items[0].group_id === first.group_id ? [b, second.group_id] : [a, first.group_id];
  await unseen.approve();
  const continuation = async start => {
    const next = await page({ limit: 1, cursor: start.next_cursor });
    assert.deepEqual(next.snapshot, start.snapshot);
    assert.equal(next.items.length, 1);
    assert.equal(next.items[0].group_id, group_id);
    return next.items[0].claim_state;
  };
  assert.equal(await continuation(initial), 'pending-review');
  const approved = await page({ limit: 1 });
  assert.notEqual(approved.snapshot.snapshot_id, initial.snapshot.snapshot_id);
  await unseen.act('deactivate-deployment');
  await restart();
  assert.equal(await continuation(approved), 'approved');
  assert.equal((await page()).items.length, 1);
  assert.partialDeepStrictEqual(await unseen.status(), { verification_status: 'WITHDRAWN', group_id });
});
