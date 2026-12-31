import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { apiError, digest, utc } from './registry-protocol.mjs';
import { copyFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { identityPath, registry } from './registry.mjs';

test('seeded reports, historical proofs and last six complete months survive a backup restore', async t => {
  const { run, cli, rejected, stop, restart, http, dir } = await registry(t, { demo: true });
  const identity = await http.get(identityPath);
  const health = (await http.get('/healthz')).data;
  const leaderboard = period => cli('leaderboard', '--through-period', period).items;
  const claimed = leaderboard('2026-06');
  assert.equal(claimed.length, 2);
  assert.partialDeepStrictEqual(claimed[0], {
    label: 'Campus Operator s.r.o.', deployment_count: 2, claim_state: 'approved', weight_numerator: '65000'
  });
  assert.partialDeepStrictEqual(claimed[1], {
    label: 'City Operator kft.', claim_state: 'pending-review', weight_numerator: '30000'
  });
  const unclaimed = cli('leaderboard', '--view', 'unclaimed', '--through-period', '2026-06').items;
  assert.equal(unclaimed.length, 1);
  assert.partialDeepStrictEqual(unclaimed[0], { row_id: 'dep_00000000000000000000000000000004', weight_numerator: '12000' });
  assert.partialDeepStrictEqual(cli('revenue', '--period', '2026-07-28', '--currency', 'USD'), {
    deployment_count: 4, captured_minor: 276000, refunded_minor: 8000, net_minor: 268000, payment_count: 72
  });
  const { Items } = cli('settlements', '--period', '2026-06', '--currency', 'USD');
  assert.deepEqual(Items.map(row => row.beneficiary_type), ['FOUNDER', 'OPERATOR_GROUP']);
  assert.partialDeepStrictEqual(Items[0], {
    earlier_three_month_average_minor: 30000, prior_three_month_average_minor: 40000,
    recent_three_month_average_minor: 60000, prior_growth_basis_points: 3333, recent_growth_basis_points: 5000,
    acceleration_basis_points: 1667, valuation_adjustment_basis_points: 1666, effective_valuation_multiplier_basis_points: 34998,
    ttm_commission_basis_minor: 390000, ttm_network_commission_pool_minor: 19500,
    indicative_network_value_minor: 1364922, valuation_is_non_binding: true
  });
  const now = new Date();
  const last = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1)).toISOString().slice(0, 7);
  assert.deepEqual(leaderboard(last).map(row => row.weight_numerator), ['65000', '30000']);
  function verifyProof(size) {
    const proof = cli('merkle-proof', '--ledger-index', '1', '--tree-size', String(size));
    const verified = JSON.parse(run(['verify-merkle-proof', '--file', '-'], { input: JSON.stringify(proof) }));
    assert.deepEqual(verified, { valid: true, tree_size: size, ledger_index: 1, root_hash: proof.tree_head.root_hash });
    return verified.root_hash;
  }
  const prefix = verifyProof(36);
  const proof = cli('merkle-consistency', '--old-tree-size', '1', '--new-tree-size', '2');
  const path = join(dir, 'proof.json');
  await writeFile(path, JSON.stringify(proof));
  assert.equal(proof.old_tree_size, 1);
  const root = verifyProof(2);
  assert.equal(proof.tree_head.root_hash, root);
  assert.equal(cli('verify-merkle-consistency', '--file', path).root_hash, root);
  rejected(['merkle-proof', '--ledger-index', '3', '--tree-size', '2'], /ledger|tree|proof/i);
  rejected(['merkle-consistency', '--old-tree-size', '3', '--new-tree-size', '2'], /tree|proof|size/i);
  await stop();
  for (const file of ['registry-demo.db', 'demo-key.pem', 'keyring.json']) {
    const path = join(dir, file);
    await copyFile(path, path + '.backup');
    await rm(path);
    await copyFile(path + '.backup', path);
  }
  await restart();
  assert.equal((await http.get(identityPath)).text, identity.text);
  assert.deepEqual((await http.get('/healthz')).data, health);
  assert.equal(verifyProof(36), prefix);
  assert.deepEqual(cli('settlements', '--period', '2026-06', '--currency', 'USD').Items, Items);
});

test('only an explicitly marked partial demo can resume after interrupted writes', async t => {
  const { dir, stop, rejected, restart, cli, http } = await registry(t, { demo: true });
  const expected = (await http.get('/healthz')).data.entry_count;
  await stop();
  const path = join(dir, 'registry-demo.db');
  for (const file of [path, join(dir, 'demo-key.pem'), join(dir, 'keyring.json')]) await rm(file);
  function edit(sql) {
    const db = new DatabaseSync(path);
    try { db.exec(sql); } finally { db.close(); }
  }
  // initialize migrates the empty database before checking the provisioned key.
  rejected(['initialize'], /signing key is absent/, { environment: { REGISTRY_GENERATE_SIGNING_KEY: 'false' } });
  edit("CREATE TRIGGER interrupt_seed BEFORE INSERT ON mau_batches BEGIN SELECT RAISE(ABORT,'seed interrupted'); END");
  rejected(['start-demo'], /seed interrupted/);
  edit('DROP TRIGGER interrupt_seed');
  await copyFile(path, path + '.partial');
  edit('DROP TRIGGER demo_seed_metadata_no_delete; DELETE FROM demo_seed_metadata');
  rejected(['start-demo'], /populated unmarked registry/);
  await copyFile(path + '.partial', path);
  await restart();
  assert.equal((await http.get('/healthz')).data.entry_count, expected);
  assert.equal(cli('settlements', '--period', '2026-06', '--currency', 'USD').Items.length, 2);
});

test('exit review, ownership transfer and final allocation retain their signed history across restarts', async t => {
  const { cli, rejected, restart, http, dir, stop } = await registry(t, { demo: true });
  const source = (await http.get('/v1/operator/claims/dep_00000000000000000000000000000001')).data.status;
  const target = (await http.get('/v1/operator/claims/dep_00000000000000000000000000000003')).data.status;
  const subject = s => ['--deployment-id', s.deployment_id, '--claim-action-id', s.claim_action_id, '--group-id', s.group_id];
  cli('approve-operator-claim', ...subject(target), '--legal-name', target.legal_name, '--reviewer-id', 'e2e-reviewer',
    '--review-reference', 'case:destination', '--idempotency-key', randomUUID());
  const recordDate = '2026-07-29';
  const date = utc().slice(0, 10);
  const checkpoint = (await http.get('/v1/ledger/checkpoints/' + recordDate)).data;
  const command = (name, flags) => [name, ...flags, '--idempotency-key', randomUUID()];
  const differentKey = args => [...args.slice(0, -1), randomUUID()];
  function commit(args) {
    const result = cli(...args);
    assert.equal(result.duplicate, false);
    assert.ok(result.event.signature && result.event.event_hash);
    const retry = cli(...args);
    assert.equal(retry.duplicate, true);
    assert.deepEqual(retry.event, result.event);
    return result;
  }
  const freeze = command('freeze-exit-review', ['--record-date', recordDate, ...subject(source), '--actor-role', 'buyer',
    '--actor-id', 'buyer-system', '--reference', 'deal:exit-lifecycle', '--evidence-hash', digest('exit evidence')]);
  const frozen = commit(freeze);
  const record = frozen.review.record;
  const id = record.review_id;
  assert.equal(frozen.review.status, 'review-pending');
  assert.equal(record.checkpoint_hash, checkpoint.checkpoint_hash);
  assert.equal(record.merkle_tree_size, checkpoint.through_ledger_index);
  assert.equal(record.deployments.length, 2);
  assert.equal(record.settlements.length, 1);
  rejected(differentKey(freeze), /already has an exit review/);
  const prepare = hash => command('prepare-ownership-transfer', ['--exit-review-id', id, '--deployment-id', source.deployment_id,
    '--claim-action-id', source.claim_action_id, '--source-group-id', source.group_id, '--target-group-id', target.group_id,
    '--exit-verification-event-hash', hash, '--requester-id', 'transfer-request-system', '--reference', 'request:transfer',
    '--evidence-hash', digest('transfer evidence')]);
  rejected(prepare(frozen.event.event_hash), /verif|eligible|boundary/i);
  const verify = command('decide-exit-review', ['--review-id', id, '--decision', 'verify', '--effective-date', date,
    '--actor-role', 'auditor', '--actor-id', 'exit-auditor', '--reference', 'audit:exit-verified', '--evidence-hash', digest('verified')]);
  const verified = commit(verify);
  assert.equal(verified.review.status, 'verified-eligible');
  assert.equal(verified.event.record_hash, record.record_hash);
  rejected(verify.map(value => value === 'audit:exit-verified' ? 'audit:other' : value), /idempotency|conflict/i);
  rejected(differentKey(verify), /transition/);
  const args = prepare(verified.event.event_hash);
  const prepared = commit(args);
  const transfer = prepared.transfer.record.transfer_id;
  assert.equal(prepared.transfer.status, 'prepared');
  rejected(differentKey(args), /conflicts with another active transfer/);
  await restart();
  assert.deepEqual(cli('show-ownership-transfer', '--transfer-id', transfer), prepared.transfer);
  const manager = ['--transfer-id', transfer, '--effective-date', date, '--manager-id', 'registry-manager'];
  const complete = command('complete-ownership-transfer', [...manager, '--reference', 'decision:completed',
    '--evidence-hash', digest('completed')]);
  rejected(complete, /transition/);
  const approved = commit(command('decide-ownership-transfer', [...manager, '--decision', 'approve',
    '--reference', 'decision:approved', '--evidence-hash', digest('approved')]));
  assert.equal(approved.transfer.status, 'approved');
  assert.equal(approved.event.previous_transfer_event_hash, prepared.event.event_hash);
  const completed = commit(complete);
  assert.equal(completed.transfer.status, 'completed');
  assert.equal(completed.event.previous_transfer_event_hash, approved.event.event_hash);
  assert.partialDeepStrictEqual(completed.transfer.membership, { source_group_id: source.group_id, target_group_id: target.group_id,
    completion_event_index: completed.event.event_index, completion_event_hash: completed.event.event_hash });
  rejected(command('cancel-ownership-transfer', [...manager, '--reference', 'decision:cancel', '--reason-code', 'late-cancel',
    '--evidence-hash', digest('late')]), /transition/);
  assert.deepEqual(cli('show-exit-review', '--review-id', id).record, record);
  const contract = ['--exit-review-id', id, '--exit-verification-event-hash', verified.event.event_hash,
    '--contract-reference', 'contract:completed-transfer', '--contract-terms-hash', digest('terms'),
    '--evidence-hash', digest('allocation evidence'), '--allocator-id', 'allocation-system'];
  rejected(command('create-exit-allocation', [...contract, '--decision-mode', 'no-transfer',
    '--beneficiary-id', 'contract:legacy-beneficiary']), /beneficiary decision is not valid/);
  const allocate = command('create-exit-allocation', [...contract, '--decision-mode', 'completed-transfer',
    '--ownership-transfer-id', transfer, '--ownership-transfer-completion-event-hash', completed.event.event_hash]);
  const created = commit(allocate);
  const allocation = created.allocation.record;
  assert.equal(allocation.beneficiary_id, target.group_id);
  assert.equal(allocation.ownership_transfer_completion_event_index, completed.event.event_index);
  assert.equal(allocation.ownership_transfer_completion_event_hash, completed.event.event_hash);
  assert.equal(allocation.currency_allocations.length, 1);
  const [currency] = allocation.currency_allocations;
  assert.equal(currency.distributable_minor, allocation.settlement_sources[0].distributable_minor);
  assert.equal(currency.allocated_minor, currency.distributable_minor);
  rejected(differentKey(allocate), /already has a final allocation/);
  const verifyAllocation = command('verify-exit-allocation', ['--allocation-id', allocation.allocation_id,
    '--verifier-id', 'allocation-verifier', '--reference', 'audit:allocation', '--evidence-hash', digest('allocation')]);
  const final = commit(verifyAllocation);
  assert.equal(final.allocation.status, 'verified-final');
  assert.equal(final.event.previous_allocation_event_hash, created.event.event_hash);
  rejected(differentKey(verifyAllocation), /transition/);
  await restart();
  for (const [name, item, flag, value, events] of [
    ['exit-reviews', verified.review, '--review-id', id, [frozen.event, verified.event]],
    ['ownership-transfers', completed.transfer, '--transfer-id', transfer, [prepared.event, approved.event, completed.event]],
    ['exit-allocations', final.allocation, '--allocation-id', allocation.allocation_id, [created.event, final.event]]
  ]) {
    const page = cli('list-' + name, '--status', item.status, '--limit', '10');
    assert.equal(page.items.length, 1);
    assert.deepEqual(page.items[0].record, item.record);
    assert.equal(page.items[0].latest_event_hash, item.latest_event_hash);
    assert.deepEqual(cli('show-' + name.slice(0, -1), flag, value), { ...item, events });
  }
  const board = (await http.get('/v1/leaderboard')).data;
  assert.ok(board.items.some(row => row.group_id === target.group_id && row.deployment_count >= 2));
  const db = new DatabaseSync(join(dir, 'registry-demo.db'));
  try {
    const change = 'UPDATE exit_allocation_currency_allocations SET allocated_minor=allocated_minor+1, distributable_minor=distributable_minor+1';
    assert.throws(() => db.exec(change), /immutable|append.only|cannot/i);
    db.exec('DROP TRIGGER exit_allocation_currency_allocations_no_update');
    assert.equal(db.prepare(change).run().changes, 1);
  } finally { db.close(); }
  await apiError(http.get('/healthz', { expectedStatus: 503 }), 'registry_unavailable');
  await stop();
  rejected(['show-exit-allocation', '--allocation-id', allocation.allocation_id], /final exit allocation/);
});
