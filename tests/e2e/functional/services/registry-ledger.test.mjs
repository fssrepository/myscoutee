import assert from 'node:assert/strict';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { identityPath, registry } from './registry.mjs';
import { apiError, batchPath, checkSignature, deployment, digest, message, readIdentity, registerPath, revenuePath, zeroHash } from './registry-protocol.mjs';

test('strict request targets, methods and JSON leave the registry unchanged', async t => {
  const server = await registry(t);
  const { http, run, scope, restart } = server;
  const before = (await http.get('/healthz')).data;
  const { text, registry_key_id } = await readIdentity(server);
  assert.deepEqual(before, {
    status: 'ok', protocol_version: '1', registry_scope: scope, registry_key_id,
    ledger_index: 0, entry_count: 0, ledger_head_hash: zeroHash
  });
  assert.equal((await http.get(identityPath)).text, text);
  await apiError(http.get(identityPath + '?alias=true', { expectedStatus: 400 }), 'invalid_request_target');
  const reply = await apiError(http.get(registerPath, { expectedStatus: 405 }), 'method_not_allowed');
  assert.equal(reply.headers.allow, 'POST');
  for (const path of [registerPath + '?alias=true', '/v1/deployments/%72egister']) {
    await apiError(http.post(path, { json: {}, expectedStatus: 400 }), 'invalid_request_target');
  }
  const headers = { 'Content-Type': 'application/json' };
  for (const body of ['{"protocol_version":"1","unknown":true}', '{}{}', '{"protocol_version":"1","protocol_version":"1"}',
    Buffer.concat([Buffer.from('{"software_version":"'), Buffer.of(255), Buffer.from('"}')])]) {
    await apiError(http.post(registerPath, { body, headers, expectedStatus: 400 }), 'invalid_json');
  }
  await apiError(http.post(registerPath, {
    body: '{}', headers: { 'Content-Type': 'application/json; charset=iso-8859-1' }, expectedStatus: 415
  }), 'unsupported_media_type');
  await apiError(http.post(batchPath, { body: 'x'.repeat(65537), headers, expectedStatus: 413 }), 'request_too_large');
  run(['healthcheck']);
  assert.deepEqual((await http.get('/healthz')).data, before);
  await restart();
  assert.equal((await http.get(identityPath)).text, text);
  assert.deepEqual((await http.get('/healthz')).data, before);
});

test('two registries isolate deployments and signed ledger receipts across restarts', async t => {
  const alpha = await registry(t);
  const beta = await registry(t, { scope: 'e2e:second-registry' });
  const { http, scope, dir } = alpha;
  const { key, text, registry_key_id, registry_public_key } = await readIdentity(alpha);
  const other = await readIdentity(beta);
  assert.notEqual(dir, beta.dir);
  assert.notEqual(registry_key_id, other.registry_key_id);
  assert.notEqual(registry_public_key, other.registry_public_key);
  const binding = { registry_scope: scope, registry_key_id, registry_public_key };
  const client = deployment(scope);
  const request = client.registration();
  const invalid = json => ({ ...json, signature: Buffer.alloc(64).toString('base64') });
  await apiError(beta.http.post(registerPath, { json: request, expectedStatus: 400 }), 'registry_scope_mismatch');
  await apiError(http.post(registerPath, { json: invalid(request), expectedStatus: 401 }), 'invalid_signature');
  assert.equal((await http.get('/healthz')).data.entry_count, 0);
  await apiError(http.post(registerPath, { json: { ...request, software_version: 'changed' },
    expectedStatus: 400 }), 'invalid_payload_hash');
  const accepted = (await http.post(registerPath, { json: request, expectedStatus: 201 })).data;
  const { deployment_id } = accepted;
  assert.ok(deployment_id);
  assert.partialDeepStrictEqual(accepted, { ...binding, protocol_version: '1', duplicate: false, public_key_fingerprint: client.fingerprint });
  checkSignature(key, accepted.receipt_signature, 'registration-receipt', '1', scope, deployment_id, client.fingerprint,
    accepted.registered_at, registry_key_id);
  assert.deepEqual((await http.post(registerPath, { json: request })).data, { ...accepted, duplicate: true });
  for (const [field, code] of [['nonce', 'replay_conflict'], ['idempotency_key', 'idempotency_conflict']]) {
    const json = client.registration({ [field]: request[field], software_version: 'changed' });
    await apiError(http.post(registerPath, { json, expectedStatus: 409 }), code);
  }
  const batch = client.installation(deployment_id);
  await apiError(http.post(batchPath, { json: invalid(batch), expectedStatus: 401 }), 'invalid_signature');
  const { DatabaseSync } = await import('node:sqlite');
  const weights = new DatabaseSync(join(dir, 'registry.db'));
  try {
    weights.exec(`CREATE TRIGGER reject_test_ledger_weight_insert BEFORE INSERT ON ledger_weight_rows
      BEGIN SELECT RAISE(ABORT, 'forced weight insert failure'); END`);
    await apiError(http.post(batchPath, { json: batch, expectedStatus: 500 }), 'internal_error');
    for (const table of ['ledger_entries', 'ledger_weight_rows', 'mau_batches']) {
      assert.equal(weights.prepare('SELECT count(*) AS n FROM ' + table).get().n, 0, table);
    }
    for (const table of ['used_nonces', 'idempotency_records']) {
      assert.equal(weights.prepare("SELECT count(*) AS n FROM " + table + " WHERE result_type = 'batch'").get().n, 0, table);
    }
    weights.exec('DROP TRIGGER reject_test_ledger_weight_insert');
  } finally { weights.close(); }
  assert.equal((await http.get('/healthz')).data.entry_count, 0);
  const result = (await http.post(batchPath, { json: batch, expectedStatus: 201 })).data;
  const { batch_id, receipt: r } = result;
  assert.ok(batch_id);
  assert.partialDeepStrictEqual(result, { protocol_version: '1', registry_scope: scope, deployment_id, duplicate: false });
  assert.partialDeepStrictEqual(r, {
    ...binding, ledger_index: 1, previous_entry_hash: zeroHash, batch_hash: batch.payload_hash, kind: batch.kind,
    period: batch.period, ruleset_version: batch.ruleset_version, qualified_mau_count: 0
  });
  assert.ok(!r.commitment_hash);
  assert.equal(r.entry_hash, digest(message('ledger-entry', '1', scope, 1, 'INSTALLATION_TEST_BATCH_ACCEPTED',
    deployment_id, batch_id, r.kind, r.period, r.ruleset_version, 0, r.batch_hash, zeroHash, r.accepted_at)));
  checkSignature(key, r.signature, 'mau-receipt', '1', scope, batch_id, deployment_id, 1, r.entry_hash, zeroHash,
    r.batch_hash, r.kind, r.period, r.ruleset_version, 0, r.accepted_at, r.checkpoint_date, registry_key_id);
  for (const [field, code] of [['nonce', 'replay_conflict'], ['idempotency_key', 'idempotency_conflict']]) {
    const json = client.installation(deployment_id, { [field]: batch[field], period: '2025-01' });
    await apiError(http.post(batchPath, { json, expectedStatus: 409 }), code);
  }
  const retry = { ...result, duplicate: true };
  assert.deepEqual((await http.post(batchPath, { json: batch })).data, retry);
  const path = batchPath + '/' + batch_id + '/receipt';
  const stored = await http.get(path);
  assert.deepEqual(stored.data, retry);
  await apiError(beta.http.post(batchPath, { json: batch, expectedStatus: 404 }), 'deployment_not_found');
  await apiError(beta.http.get(path, { expectedStatus: 404 }), 'receipt_not_found');
  assert.partialDeepStrictEqual((await beta.http.get('/healthz')).data, { entry_count: 0, ledger_index: 0, ledger_head_hash: zeroHash });
  const health = (await http.get('/healthz')).data;
  assert.partialDeepStrictEqual(health, { ledger_index: 1, entry_count: 1, ledger_head_hash: r.entry_hash });
  assert.equal((await stat(join(dir, 'key.pem'))).mode & 0o777, 0o600);
  await alpha.restart();
  assert.equal((await http.get(identityPath)).text, text);
  assert.equal((await http.get(path)).text, stored.text);
  assert.deepEqual((await http.get('/healthz')).data, health);
  const db = new DatabaseSync(join(dir, 'registry.db'));
  try {
    assert.partialDeepStrictEqual(db.prepare('SELECT * FROM ledger_weight_rows WHERE ledger_index = 1').get(), {
      deployment_id, period: r.period, ruleset_version: r.ruleset_version, qualified_mau_count: 0,
      weight_numerator: 0, weight_denominator: 1, accepted_at: r.accepted_at, source_entry_hash: r.entry_hash
    });
    db.exec('DROP TRIGGER mau_batches_no_update');
    assert.equal(db.prepare('UPDATE mau_batches SET payload_hash=? WHERE batch_id=?').run(zeroHash, batch_id).changes, 1);
  } finally { db.close(); }
  await apiError(http.get('/healthz', { expectedStatus: 503 }), 'registry_unavailable');
  await apiError(http.get(identityPath, { expectedStatus: 503 }), 'registry_integrity_unavailable');
  for (const [target, json] of [[registerPath, deployment(scope).registration()], [batchPath, client.installation(deployment_id)]]) {
    await apiError(http.post(target, { json, expectedStatus: 503 }), 'registry_integrity_unavailable');
  }
  await alpha.stop();
  alpha.rejected([], /batch|integrity/i);
});

test('published notices stay readable after restart and the registry refuses a damaged feed', async t => {
  const { DatabaseSync } = await import('node:sqlite');
  const server = await registry(t);
  const { http, cli, run, dir, restart, stop, rejected, scope } = server;
  const { key, registry_key_id } = await readIdentity(server);
  const feed = async () => {
    const { items, snapshot: s } = (await http.get('/v1/announcements')).data;
    assert.equal(s.registry_key_id, registry_key_id);
    assert.equal(s.registry_scope, scope);
    assert.equal(s.snapshot_hash, digest(message('announcement-snapshot-hash', s.snapshot_id, s.as_of,
      s.through_sequence, s.announcement_head_hash, s.kind, s.severity, s.channel, s.include_expired, s.created_at,
      scope, registry_key_id)));
    checkSignature(key, s.signature, 'announcement-snapshot-receipt', s.snapshot_hash, scope, registry_key_id);
    return items;
  };
  assert.deepEqual(await feed(), []);
  const file = join(dir, 'notice.json');
  const draft = {
    protocol_version: '1', publication_id: 'operator-notice-first', kind: 'GENERAL', severity: 'NOTICE',
    published_at: new Date(Date.now() - 60000).toISOString().slice(0, 19) + 'Z',
    title_key: 'operator.notice.title', body_key: 'operator.notice.body',
    links: [{ relation: 'details', url: 'https://example.test/notice' }]
  };
  const publish = ['publish-announcement', '--file'];
  const input = JSON.stringify(draft);
  await writeFile(file, input);
  const missing = join(dir, 'missing-volume');
  rejected([...publish, file], /open local registry/, {
    environment: {
      REGISTRY_DATABASE_PATH: join(missing, 'registry.db'),
      REGISTRY_SIGNING_KEY_PATH: join(missing, 'key.pem'),
      REGISTRY_GLOBAL_IDENTITY_VOPRF_KEYRING_PATH: join(missing, 'keyring.json'),
      REGISTRY_GENERATE_SIGNING_KEY: 'true'
    }
  });
  await assert.rejects(stat(missing), { code: 'ENOENT' });
  // Publication must inspect an existing volume read-only before any migration.
  const legacy = join(dir, 'legacy.db');
  const rejectVolume = async () => {
    const before = await readFile(legacy);
    rejected([...publish, file], /open local registry/, {
      environment: { REGISTRY_DATABASE_PATH: legacy }
    });
    assert.deepEqual(await readFile(legacy), before);
    assert.deepEqual(await feed(), []);
  };
  await writeFile(legacy, 'not a database');
  await rejectVolume();
  await writeFile(legacy, '');
  for (const statement of [
    'CREATE TABLE unrelated (id INTEGER)',
    'CREATE TABLE registry_identity(singleton INTEGER, protocol_version TEXT, registry_scope TEXT, registry_key_id TEXT, public_key_der BLOB, created_at TEXT)',
    "INSERT INTO registry_identity VALUES(1,'1','test','key',X'00','2026-07-28'),(2,'1','other','key',X'00','2026-07-28')"
  ]) {
    const volume = new DatabaseSync(legacy);
    try {
      volume.exec(statement);
    } finally {
      volume.close();
    }
    await rejectVolume();
  }
  const published = cli(...publish, file);
  const entry = published.announcement;
  assert.equal(published.duplicate, false);
  assert.equal(entry.publication_id, draft.publication_id);
  assert.equal(entry.registry_key_id, registry_key_id);
  assert.equal(entry.content_hash, digest(message('announcement-content', draft.title_key, draft.body_key, 0)));
  assert.equal(entry.links_hash, digest(message('announcement-links', 1, 'details', draft.links[0].url)));
  assert.equal(entry.update_manifest_hash, zeroHash);
  assert.equal(entry.announcement_hash, digest(message('announcement-entry', '1', scope, 1, entry.announcement_id,
    draft.publication_id, draft.kind, draft.severity, draft.published_at, '', entry.content_hash, entry.links_hash,
    zeroHash, zeroHash, entry.accepted_at, registry_key_id)));
  checkSignature(key, entry.signature, 'announcement-receipt', entry.announcement_hash, scope, registry_key_id);
  assert.deepEqual(await feed(), [entry]);
  await restart();
  const retry = JSON.parse(run([...publish, '-'], { input }));
  assert.deepEqual(retry, { ...published, duplicate: true });
  rejected([...publish, '-'], /announcement_conflict|publication_id/, {
    input: JSON.stringify({ ...draft, severity: 'CRITICAL' })
  });
  assert.deepEqual(await feed(), [entry]);

  const examples = new URL('../../../../../myscoutee-registry/guides/publication/manuals/protocols/examples/', import.meta.url);
  for (const kind of ['general', 'update']) {
    const example = fileURLToPath(new URL('announcement-' + kind + '.json', examples));
    const publication = cli(...publish, example);
    assert.equal(publication.duplicate, false);
    const params = { kind: kind.toUpperCase(), include_expired: true };
    if (kind === 'update') params.channel = 'stable';
    const page = await http.get('/v1/announcements', { params });
    assert.deepEqual(page.data.items[0], publication.announcement);
  }

  const db = new DatabaseSync(join(dir, 'registry.db'));
  try {
    const change = "UPDATE announcements SET severity = 'CRITICAL' WHERE sequence = 1";
    assert.throws(() => db.exec(change), /immutable|append.only|cannot/i);
    assert.throws(() => db.exec('DELETE FROM announcements WHERE sequence = 1'), /immutable|append.only|cannot/i);
    db.exec('DROP TRIGGER announcements_no_update');
    db.exec(change);
  } finally { db.close(); }
  await apiError(http.get('/v1/announcements', { expectedStatus: 503 }), 'registry_integrity_unavailable');
  await stop();
  rejected([], /announcement|integrity/i);
});

test('QMAU corrections update the leaderboard and extend the signed ledger', async t => {
  const server = await registry(t);
  const { http, scope, run, restart } = server;
  const { key, registry_key_id } = await readIdentity(server);
  const client = deployment(scope);
  const { deployment_id } = (await http.post(registerPath, { json: client.registration(), expectedStatus: 201 })).data;
  const period = '2026-06';
  async function submit(json) {
    const result = (await http.post(batchPath, { json, expectedStatus: 201 })).data;
    const { batch_id, receipt: r } = result;
    assert.equal(r.batch_hash, json.payload_hash);
    checkSignature(key, r.signature, 'qmau-receipt', '1', scope, batch_id, deployment_id, r.ledger_index, r.entry_hash,
      r.previous_entry_hash, json.payload_hash, json.kind, period, json.ruleset_version, json.qualified_mau_count,
      json.commitment_hash, json.revision, json.supersedes_batch_id, r.accepted_at, r.checkpoint_date, registry_key_id);
    assert.deepEqual((await http.post(batchPath, { json })).data, { ...result, duplicate: true });
    return result;
  }
  const first = await submit(client.qualified(deployment_id, period, 100));
  const second = await submit(client.qualified(deployment_id, period, 150, 2, first.batch_id));
  assert.equal(second.receipt.previous_entry_hash, first.receipt.entry_hash);
  const stale = client.qualified(deployment_id, period, 175, 3, first.batch_id);
  await apiError(http.post(batchPath, { json: stale, expectedStatus: 409 }), 'qmau_revision_conflict');
  await restart();
  assert.deepEqual((await http.get(batchPath + '/' + second.batch_id + '/receipt')).data, { ...second, duplicate: true });
  const params = { view: 'unclaimed', through_period: period };
  const page = (await http.get('/v1/leaderboard', { params })).data;
  assert.equal(page.items.length, 1);
  assert.partialDeepStrictEqual(page.items[0], { row_id: deployment_id, weight_numerator: '25', weight_denominator: '1' });
  const inclusion = (await http.get('/v1/ledger/merkle/inclusion/0/1')).data;
  const consistency = (await http.get('/v1/ledger/merkle/consistency/1/0')).data;
  assert.equal(inclusion.ledger_entry_hash, first.receipt.entry_hash);
  assert.equal(inclusion.tree_head.tree_size, 2);
  assert.equal(consistency.tree_head.root_hash, inclusion.tree_head.root_hash);
  for (const [kind, proof] of [['proof', inclusion], ['consistency', consistency]]) {
    const result = JSON.parse(run(['verify-merkle-' + kind, '--file', '-'], { input: JSON.stringify(proof) }));
    assert.equal(result.valid, true);
    assert.equal(result.root_hash, inclusion.tree_head.root_hash);
  }
});

test('revenue receipts preserve the network pool, corrections and explicit empty days', async t => {
  const server = await registry(t);
  const { http, scope, cli, restart } = server;
  const { key, registry_key_id } = await readIdentity(server);
  const period = '2026-07-27';
  const emptyPeriod = '2026-07-26';
  const row = { currency_code: 'EUR', fraction_digits: 2, captured_minor: 19, refunded_minor: 0,
    net_minor: 19, commission_basis_minor: 19, estimated_commission_minor: 0, payment_count: 1 };
  async function submit(json) {
    const result = (await http.post(revenuePath, { json, expectedStatus: 201 })).data;
    const { batch_id, receipt: r } = result;
    assert.equal(r.batch_hash, json.payload_hash);
    checkSignature(key, r.signature, 'revenue-receipt', '1', scope, batch_id, json.deployment_id, r.ledger_index,
      r.entry_hash, r.previous_entry_hash, json.payload_hash, json.kind, json.period, json.revision, json.supersedes_batch_id,
      json.ruleset_version, json.commission_rate_basis_points, json.currencies.length, r.accepted_at, r.checkpoint_date, registry_key_id);
    assert.deepEqual((await http.post(revenuePath, { json })).data, { ...result, duplicate: true });
    return result;
  }
  async function report() {
    const client = deployment(scope);
    const { deployment_id } = (await http.post(registerPath, { json: client.registration(), expectedStatus: 201 })).data;
    const result = await submit(client.revenue(deployment_id, period, [row]));
    return { client, deployment_id, result };
  }
  const { client, deployment_id, result } = await report();
  await report();
  const summary = (...args) => cli('revenue', '--period', period, '--currency', 'EUR', ...args);
  assert.partialDeepStrictEqual(summary(), { net_minor: 38, network_commission_pool_minor: 1,
    reported_estimated_commission_minor: 0, active_batch_count: 2, currency_batch_count: 2 });
  assert.partialDeepStrictEqual(summary('--deployment-id', deployment_id), { commission_basis_minor: 19,
    network_commission_pool_minor: 1, reported_estimated_commission_minor: 0 });
  const rows = [{ ...row, captured_minor: 100, refunded_minor: 20, net_minor: 80, commission_basis_minor: 80,
    estimated_commission_minor: 4, payment_count: 2 }];
  const revision = () => client.revenue(deployment_id, period, rows, 2, result.batch_id);
  const corrected = await submit(revision());
  await apiError(http.post(revenuePath, { json: revision(), expectedStatus: 409 }), 'revenue_revision_conflict');
  await apiError(http.post(revenuePath, {
    json: client.revenue(deployment_id, emptyPeriod, null), expectedStatus: 400
  }), 'invalid_revenue_batch');
  await submit(client.revenue(deployment_id, emptyPeriod, []));
  await restart();
  assert.deepEqual((await http.get(revenuePath + '/' + corrected.batch_id + '/receipt')).data, { ...corrected, duplicate: true });
  assert.partialDeepStrictEqual(summary(), { net_minor: 99, network_commission_pool_minor: 4, active_batch_count: 2 });
  assert.partialDeepStrictEqual(cli('revenue', '--period', emptyPeriod, '--currency', 'USD'), {
    active_batch_count: 1, currency_batch_count: 0, deployment_count: 1, fraction_digits: 2, network_commission_pool_minor: 0
  });
});

for (const kind of ['installation', 'revenue']) {
  test('registry refuses an orphan ' + kind + ' batch without a matching ledger entry', async t => {
    const { DatabaseSync } = await import('node:sqlite');
    const { http, scope, dir, stop, rejected } = await registry(t);
    const client = deployment(scope);
    const { deployment_id } = (await http.post(registerPath, { json: client.registration(), expectedStatus: 201 })).data;
    const installation = kind === 'installation';
    const request = installation ? client.installation(deployment_id) : client.revenue(deployment_id, '2026-07-26', []);
    await http.post(installation ? batchPath : revenuePath, { json: request, expectedStatus: 201 });
    await http.get('/healthz');
    const db = new DatabaseSync(join(dir, 'registry.db'));
    try {
      db.exec('PRAGMA foreign_keys=OFF');
      const sql = installation ? `
        INSERT INTO mau_batches
        SELECT batch_id || '-orphan', deployment_id, 'orphan', request_timestamp, request_nonce,
          deployment_signature, kind, period, ruleset_version, qualified_mau_count, commitment_hash,
          revision, supersedes_batch_id, payload_hash, accepted_at, ledger_index + 1, receipt_signature
        FROM mau_batches` : `
        INSERT INTO revenue_batches
        SELECT batch_id || '-orphan', deployment_id, 'orphan', request_timestamp, request_nonce,
          deployment_signature, kind, '2026-07-25', revision, supersedes_batch_id, ruleset_version,
          commission_rate_basis_points, currency_count, payload_hash, accepted_at, ledger_index + 1, receipt_signature
        FROM revenue_batches`;
      assert.equal(db.prepare(sql).run().changes, 1);
    } finally { db.close(); }
    await apiError(http.get('/healthz', { expectedStatus: 503 }), 'registry_unavailable');
    await stop();
    rejected([], /scan (revenue )?batch for verification/);
  });
}
