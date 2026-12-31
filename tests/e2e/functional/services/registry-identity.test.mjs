import assert from 'node:assert/strict';
import { createECDH, randomUUID, verify } from 'node:crypto';
import { join } from 'node:path';
import test from 'node:test';
import { registry } from './registry.mjs';
import {
  apiError, batchPath, canonical, checkSignature, deployment, digest, message, readIdentity, registerPath, utc
} from './registry-protocol.mjs';

const root = '/v1/global-identities/';
const links = root + 'links';
const actions = root + 'link-actions';
const evaluate = root + 'evaluate';
const presence = root + 'presence-batches';
const period = '2026-06';
const snapshot = root + 'dedup/' + period;

async function setup(t) {
  const server = await registry(t);
  const { http, scope } = server;
  const { key, registry_key_id } = await readIdentity(server);
  const current = (await http.get(root + 'voprf-keys/current')).data;
  const { key_version, suite, mode, public_key, status, activated_at } = current;
  assert.equal(status, 'ACTIVE');
  checkSignature(key, current.signature, 'global-identity-voprf-key', '1', scope, key_version, suite,
    mode, public_key, status, activated_at, registry_key_id);
  async function post(path, json, expectedStatus = 201) {
    return (await http.post(path, { json, expectedStatus })).data;
  }
  async function register() {
    const client = deployment(scope);
    const { deployment_id } = await post(registerPath, client.registration());
    const consent = { consent_version: 'global-dedup-consent-v1', consent_evidence_commitment: digest(randomUUID()), verified_at: utc() };
    function link(commitment, fields = {}) {
      const body = { deployment_id, key_version, suite, network_identity_commitment: commitment,
        ...consent, effective_period: period, ...fields };
      return client.signed(links, body, message('global-identity-link-payload', key_version, suite, commitment,
        body.consent_version, body.consent_evidence_commitment, body.verified_at, period));
    }
    function action(link_id, action, replacement) {
      const reason_commitment = digest(randomUUID());
      const correction = replacement ? {
        replacement_key_version: key_version, replacement_suite: suite, replacement_commitment: replacement, ...consent
      } : {};
      return client.signed(actions, { deployment_id, link_id, action, effective_period: period, reason_commitment, ...correction },
        message('global-identity-link-action-payload', action, link_id, correction.replacement_key_version ?? 0,
          correction.replacement_suite, replacement, correction.consent_version, correction.consent_evidence_commitment,
          correction.verified_at, period, reason_commitment));
    }
    function chunks(count, parts, revision = 1, supersedes_batch_id = '') {
      const submission_id = 'gipsub_' + randomUUID().replaceAll('-', '');
      const all = parts.flat();
      const commitment_set_hash = digest(message('global-identity-presence-set', all.length, ...all));
      return parts.map((part, index) => client.signed(presence, {
        submission_id, deployment_id, period, revision, supersedes_batch_id, reported_qmau_count: count, key_version, suite,
        chunk_index: index, chunk_count: parts.length, total_commitment_count: all.length, commitment_set_hash,
        network_identity_commitments: part
      }, canonical('global-identity-presence-chunk-v2', submission_id, period, revision, supersedes_batch_id, count,
        key_version, suite, index, parts.length, all.length, commitment_set_hash, part.length, ...part)));
    }
    const source = (...args) => post(batchPath, client.qualified(deployment_id, period, ...args));
    return { deployment_id, link, action, chunks, source, signed: client.signed };
  }
  async function accept(json) {
    const r = await post(presence, json);
    assert.partialDeepStrictEqual(r, {
      submission_id: json.submission_id, deployment_id: json.deployment_id, chunk_index: json.chunk_index,
      received_chunk_count: json.chunk_index + 1, payload_hash: json.payload_hash, duplicate: false,
      complete: json.chunk_index + 1 === json.chunk_count
    });
    const data = canonical('global-identity-presence-chunk-receipt-v2', '1', scope, r.deployment_id,
      r.submission_id, period, r.revision, r.chunk_index, r.chunk_count, r.received_chunk_count, r.total_commitment_count,
      r.commitment_set_hash, r.request_hash, r.payload_hash, r.accepted_at, r.complete, r.batch_id, r.event?.event_hash, registry_key_id);
    assert.ok(verify(null, data, key, Buffer.from(r.receipt_signature, 'base64')));
    return r;
  }
  return { ...server, key, registry_key_id, register, accept, current, post };
}

function evaluationRequest(client, { key_version, suite }) {
  // A fresh compressed point is sufficient for the evaluation endpoint.
  const blinded_element = createECDH('prime256v1').generateKeys('base64', 'compressed');
  return client.signed(evaluate, { deployment_id: client.deployment_id, key_version, suite, blinded_element },
    message('global-identity-evaluate-payload', key_version, suite, blinded_element));
}

for (const missing of ['deployment', 'key version']) {
  test('registry detects a signed evaluation with a missing ' + missing, async t => {
    const { DatabaseSync } = await import('node:sqlite');
    const { http, register, post, current, stop, dir, rejected } = await setup(t);
    const client = await register();
    await post(evaluate, evaluationRequest(client, current));
    await http.get('/healthz');
    const db = new DatabaseSync(join(dir, 'registry.db'));
    try {
      db.exec('PRAGMA foreign_keys=OFF');
      const insert = db.prepare(`
        INSERT INTO global_identity_evaluations
        SELECT evaluation_id || '-orphan', ?, 'orphan', 'orphan', request_timestamp,
          request_hash, request_signature, payload_hash, ?, suite, blinded_element, public_key,
          evaluated_element, proof, response_hash, evaluated_at, receipt_signature
        FROM global_identity_evaluations`);
      const id = missing === 'deployment' ? 'missing' : client.deployment_id;
      const version = missing === 'key version' ? current.key_version + 1 : current.key_version;
      assert.equal(insert.run(id, version).changes, 1);
    } finally { db.close(); }
    await apiError(http.get('/healthz', { expectedStatus: 503 }), 'registry_unavailable');
    await stop();
    rejected([], /global identity evaluation/);
  });
}

test('global identity receipts survive correction, unlink and restart without reactivating a link', async t => {
  const { http, register, post, current, key, registry_key_id, scope, stop, restart, dir, rejected } = await setup(t);
  const a = await register();
  const { key_version, suite, public_key } = current;
  const q = evaluationRequest(a, current);
  const result = await post(evaluate, q);
  assert.equal(result.public_key, public_key);
  assert.ok(result.proof && result.evaluated_element);
  assert.equal(result.response_hash, digest(message('global-identity-evaluation-result', key_version, suite, public_key,
    result.evaluated_element, result.proof)));
  checkSignature(key, result.receipt_signature, 'global-identity-evaluation-receipt', '1', scope, a.deployment_id,
    key_version, suite, result.request_hash, result.response_hash, result.evaluated_at, registry_key_id);
  const commitment = digest(randomUUID());
  const original = a.link(commitment);
  await apiError(http.post(links, { json: a.link(commitment, {
    nonce: original.nonce, idempotency_key: original.idempotency_key, consent_version: 'retired'
  }), expectedStatus: 400 }), 'invalid_request');
  const linked = await post(links, original);
  const { link_id } = linked.link;
  const replacement = digest(randomUUID());
  const corrected = await post(actions, a.action(link_id, 'CORRECT', replacement));
  assert.equal(corrected.event.previous_event_hash, linked.event.event_hash);
  await apiError(http.post(actions, { json: a.action(link_id, 'UNLINK', replacement), expectedStatus: 400 }), 'invalid_request');
  const unlinked = await post(actions, a.action(link_id, 'UNLINK'));
  assert.equal(unlinked.event.previous_event_hash, corrected.event.event_hash);
  assert.equal(unlinked.link.inactive_from_period, period);
  for (const [r, action] of [[linked, 'LINK'], [corrected, 'CORRECT'], [unlinked, 'UNLINK']]) {
    assert.equal(r.event.action, action);
    assert.equal(r.link.link_id, link_id);
    assert.equal(r.link.status, action === 'UNLINK' ? 'UNLINKED' : 'ACTIVE');
    assert.equal(r.link.latest_event_hash, r.event.event_hash);
    checkSignature(key, r.event.signature, 'global-identity-event-receipt', r.event.event_hash, registry_key_id);
    assert.ok(!JSON.stringify(r).includes(commitment) && !JSON.stringify(r).includes(replacement));
  }
  await restart();
  assert.deepEqual(await post(links, original, 200), { ...linked, duplicate: true });
  assert.deepEqual(await post(evaluate, q, 200), { ...result, duplicate: true });
  await stop();
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(join(dir, 'registry.db'));
  try {
    const change = db.prepare(`UPDATE global_identity_links SET status='ACTIVE', inactive_from_period='',
      latest_event_index=?, latest_event_hash=? WHERE link_id=?`).run(corrected.event.event_index, corrected.event.event_hash, link_id);
    assert.equal(change.changes, 1);
  } finally { db.close(); }
  rejected([], /current links differ/);
});

test('presence chunks reserve request keys and deduplicate across deployments and revisions', async t => {
  const { http, register, accept, restart, post, dir, stop, rejected } = await setup(t);
  const a = await register();
  const b = await register();
  const shared = digest(randomUUID());
  await apiError(http.get(snapshot, { expectedStatus: 404 }), 'global_identity_snapshot_not_found');
  await apiError(http.get(root + 'dedup/2026-13', { expectedStatus: 400 }), 'invalid_request');
  const [first, second] = a.chunks(3, [[shared], [shared]]);
  const conflict = json => apiError(http.post(presence, { json, expectedStatus: 409 }), 'global_identity_presence_conflict');
  await apiError(http.post(presence, { json: first, expectedStatus: 404 }), 'qmau_source_not_found');
  const source = await a.source(3);
  await apiError(http.post(presence, { json: a.chunks(3, [[shared]])[0], expectedStatus: 409 }), 'global_identity_link_conflict');
  for (const client of [a, b]) {
    const { link } = await post(links, client.link(shared));
    assert.equal(link.deployment_id, client.deployment_id);
  }
  await conflict(second);
  await conflict(a.chunks(4, [[shared]])[0]);
  const partial = await accept(first);
  assert.ok(!partial.batch_id && !partial.snapshot && !partial.event);
  await restart();
  for (const [field, code] of [['nonce', 'replay_conflict'], ['idempotency_key', 'idempotency_conflict']]) {
    const json = a.link(digest(randomUUID()), { [field]: first[field] });
    await apiError(http.post(links, { json, expectedStatus: 409 }), code);
  }
  assert.deepEqual(await post(presence, first, 200), { ...partial, duplicate: true });
  const accepted = await accept(second);
  assert.partialDeepStrictEqual(accepted, {
    linked_count: 2, unlinked_count: 1, snapshot: { deduplicated_network_qmau: 2, duplicate_reduction: 1 }
  });
  const initial = await b.source(4);
  await b.source(2, 2, initial.batch_id);
  await conflict(b.chunks(2, [[shared]], 2, initial.batch_id)[0]);
  const other = await accept(b.chunks(2, [[shared]], 2)[0]);
  async function check(receipt, total, linked) {
    const { data, text } = await http.get(snapshot);
    assert.deepEqual(data, receipt.snapshot);
    assert.partialDeepStrictEqual(data, {
      reported_qmau_count: total, linked_observation_count: linked, globally_unique_linked_count: 1,
      unlinked_qmau_count: 2, deduplicated_network_qmau: 3, duplicate_reduction: linked - 1, covered_deployment_count: 2
    });
    for (const value of [shared, a.deployment_id, b.deployment_id]) assert.ok(!text.includes(value));
  }
  await check(other, 5, 3);
  await a.source(1, 2, source.batch_id);
  await conflict(a.chunks(1, [[]], 2)[0]);
  const revised = await accept(a.chunks(1, [[]], 2, accepted.batch_id)[0]);
  await restart();
  await check(revised, 3, 1);
  assert.deepEqual(await post(presence, second, 200), { ...accepted, duplicate: true });

  // Replaying an older receipt must also check its original snapshot.
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(join(dir, 'registry.db'));
  try {
    const remove = db.prepare('DELETE FROM global_identity_dedup_snapshots WHERE through_event_index=?');
    const index = accepted.event.event_index;
    assert.throws(() => remove.run(index), /immutable|append.only|cannot/i);
    db.exec('DROP TRIGGER global_identity_dedup_snapshots_no_delete');
    assert.equal(remove.run(index).changes, 1);
  } finally { db.close(); }
  await apiError(http.post(presence, { json: second, expectedStatus: 503 }), 'registry_integrity_unavailable');
  await stop();
  rejected([], /snapshot/i);
});

test('presence stays bound to the deployment that submitted the signed event', async t => {
  const { http, register, accept, dir, stop, rejected } = await setup(t);
  const a = await register();
  const b = await register();
  await a.source(1);
  await b.source(1);
  const receipt = await accept(a.chunks(1, [[]])[0]);
  assert.equal((await http.get(snapshot)).data.through_event_hash, receipt.event.event_hash);
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(join(dir, 'registry.db'));
  try {
    const change = db.prepare('UPDATE global_identity_presence_batches SET deployment_id=? WHERE batch_id=?');
    assert.throws(() => change.run(b.deployment_id, receipt.batch_id), /immutable|append.only|cannot/i);
    db.exec('DROP TRIGGER global_identity_presence_batches_no_update');
    assert.equal(change.run(b.deployment_id, receipt.batch_id).changes, 1);
  } finally { db.close(); }
  await apiError(http.get('/healthz', { expectedStatus: 503 }), 'registry_unavailable');
  await stop();
  rejected([], /presence batch does not match event/);
});

test('unlink after a completed submission preserves the original presence receipt and snapshot', async t => {
  const { http, register, accept, post, restart } = await setup(t);
  const a = await register();
  const commitment = digest(randomUUID());
  await a.source(1);
  const { link } = await post(links, a.link(commitment));
  const [chunk] = a.chunks(1, [[commitment]]);
  const receipt = await accept(chunk);
  const removal = await post(actions, a.action(link.link_id, 'UNLINK'));
  await http.get('/healthz');
  await restart();
  assert.partialDeepStrictEqual((await http.get(snapshot)).data, {
    revision: receipt.snapshot.revision + 1, through_event_hash: removal.event.event_hash
  });
  assert.deepEqual(await post(presence, chunk, 200), { ...receipt, duplicate: true });
});

test('unlink during a partial submission preserves its receipt and prevents completion', async t => {
  const { http, register, accept, post, restart } = await setup(t);
  const a = await register();
  const commitment = digest(randomUUID());
  await a.source(2);
  const { link } = await post(links, a.link(commitment));
  const [first, last] = a.chunks(2, [[commitment], [commitment]]);
  const receipt = await accept(first);
  const removal = await post(actions, a.action(link.link_id, 'UNLINK'));
  await http.get('/healthz');
  await restart();
  assert.deepEqual(await post(presence, first, 200), { ...receipt, duplicate: true });
  await apiError(http.post(presence, { json: last, expectedStatus: 409 }), 'global_identity_link_conflict');
  assert.partialDeepStrictEqual((await http.get(snapshot)).data, {
    through_event_hash: removal.event.event_hash, covered_deployment_count: 0
  });
});
