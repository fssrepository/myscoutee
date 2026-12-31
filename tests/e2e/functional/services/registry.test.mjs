import assert from 'node:assert/strict';
import { createHash, generateKeyPairSync } from 'node:crypto';
import { readFile, rm, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { identityPath, registry } from './registry.mjs';

test('registry preserves its identity and requires explicit initialization after database loss', async t => {
  const { http, stop, restart, dir, rejected, run } = await registry(t);
  const original = await http.get(identityPath);
  const key = join(dir, 'key.pem');
  await stop();
  const mismatch = /configured registry signing key does not match persisted registry identity/;
  rejected([], mismatch, { environment: { REGISTRY_SCOPE: 'e2e:other-registry' } });
  const backup = await readFile(key);
  await rm(key);
  rejected([], /registry signing key is absent.*first-run generation is disabled/);
  await assert.rejects(stat(key), { code: 'ENOENT' });
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const pem = privateKey.export({ type: 'pkcs8', format: 'pem' });
  await writeFile(key, pem, { mode: 0o600 });
  rejected([], mismatch);
  await writeFile(key, backup);
  await restart();
  assert.equal((await http.get(identityPath)).text, original.text);
  await stop();

  await rm(join(dir, 'registry.db'));
  const disabled = { environment: { REGISTRY_GENERATE_SIGNING_KEY: 'false' } };
  const lost = /existing registry signing key cannot initialize a pristine database/;
  rejected([], lost);
  rejected([], lost, disabled);
  await writeFile(key, pem);
  rejected([], lost, disabled);
  const der = publicKey.export({ type: 'spki', format: 'der' });
  const id = 'rkey_' + createHash('sha256').update(der).digest('hex').slice(0, 32);
  assert.equal(JSON.parse(run(['initialize'], disabled)).registry_key_id, id);
  await restart();
  const restored = (await http.get(identityPath)).data;
  assert.equal(restored.registry_key_id, id);
  assert.equal(restored.registry_public_key, der.toString('base64'));
});

test('registry retains successive global identity key versions', async t => {
  const { stop, restart, cli, rejected } = await registry(t);
  await stop();
  const first = cli('rotate-global-identity-key');
  assert.partialDeepStrictEqual(first, { restart_required: true, key_version: 2, suite: 'P256-SHA256' });
  await restart();
  await stop();
  const next = cli('rotate-global-identity-key');
  assert.equal(next.key_version, 3);
  assert.ok(next.public_key && first.public_key && next.public_key !== first.public_key);
  rejected(['global-identity-dedup', '--period', '2026-01'], /not found/);
  await restart();
});

test('registry refuses to initialize over orphaned operator claim evidence', async t => {
  const { stop, dir, rejected } = await registry(t);
  await stop();
  const path = join(dir, 'registry.db');
  await rm(path);
  const disabled = { environment: { REGISTRY_GENERATE_SIGNING_KEY: 'false' } };
  rejected([], /existing registry signing key cannot initialize a pristine database/, disabled);

  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(path);
  t.after(() => db.close());
  db.exec(`
    PRAGMA foreign_keys = OFF;
    INSERT INTO operator_claim_verification_submissions
      (claim_action_id, deployment_id, group_id, legal_name, registration_number,
       jurisdiction, registered_address, verification_contact_name, verification_contact_role,
       verification_contact_email, authority_attested, payload_hash, submitted_at, private_record_hash)
    VALUES ('claim', 'deployment', 'group', 'Company', '1', 'HU', 'Address',
            'Contact', 'Owner', 'owner@example.test', 1, 'payload', '2026-01-01T00:00:00Z', 'digest');
  `);
  rejected(['initialize'], /durable records exist without a registry identity/, disabled);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM registry_identity').get().n, 0);
});
