import assert from 'node:assert/strict';
import { createHash, createPublicKey, generateKeyPairSync, randomUUID, sign, verify } from 'node:crypto';
import { identityPath } from './registry.mjs';

export const registerPath = '/v1/deployments/register';
export const revenuePath = '/v1/revenue/batches';
export const batchPath = '/v1/mau/batches';
export const zeroHash = 'sha256:' + '0'.repeat(64);
export const utc = (time = Date.now()) => new Date(time).toISOString().replace(/\.\d{3}Z$/, 'Z');
export const digest = data => 'sha256:' + createHash('sha256').update(data).digest('hex');
export const canonical = (type, ...fields) => Buffer.from(['myscoutee-registry-' + type, ...fields, ''].join('\n'));
export const message = (type, ...fields) => canonical(type + '-v1', ...fields);

export function checkSignature(key, signature, ...parts) {
  assert.ok(verify(null, message(...parts), key, Buffer.from(signature, 'base64')), parts[0]);
}

export function checkHeaders(reply) {
  assert.equal(reply.headers['x-content-type-options'], 'nosniff');
  assert.match(reply.headers['content-type'], /^application\/json/);
}

export async function apiError(reply, code) {
  const result = await reply;
  checkHeaders(result);
  assert.equal(result.data.error.code, code);
  assert.ok(result.data.error.message);
  return result;
}

export async function readIdentity({ http, scope }) {
  const reply = await http.get(identityPath);
  checkHeaders(reply);
  const { registry_scope, protocol_version, registry_key_id, registry_public_key, signature } = reply.data;
  assert.equal(protocol_version, '1');
  assert.equal(registry_scope, scope);
  const der = Buffer.from(registry_public_key, 'base64');
  const key = createPublicKey({ type: 'spki', format: 'der', key: der });
  assert.equal(key.asymmetricKeyType, 'ed25519');
  assert.equal(registry_key_id, 'rkey_' + digest(der).slice(7, 39));
  checkSignature(key, signature, 'identity', '1', scope, registry_key_id, registry_public_key);
  return { key, text: reply.text, registry_key_id, registry_public_key, registry_scope };
}

export function deployment(scope) {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const der = publicKey.export({ type: 'spki', format: 'der' });
  const fingerprint = digest(der);
  function signed(path, fields, payload) {
    const body = {
      protocol_version: '1', registry_scope: scope, timestamp: utc(),
      nonce: randomUUID(), idempotency_key: randomUUID(), ...fields, payload_hash: digest(payload)
    };
    const request = message('request', 'POST', path, '1', body.registry_scope, body.deployment_id ?? fingerprint,
      body.timestamp, body.nonce, body.idempotency_key, body.payload_hash);
    return { ...body, signature: sign(null, request, privateKey).toString('base64') };
  }
  function registration(fields = {}) {
    const body = { key_algorithm: 'Ed25519', public_key: der.toString('base64'), software_version: 'registry-e2e-1.0.0', ...fields };
    return signed(registerPath, body, message('registration-payload', body.key_algorithm, body.public_key, body.software_version));
  }
  function installation(deployment_id, fields = {}) {
    const body = {
      deployment_id, idempotency_key: randomUUID(), kind: 'installation-test', period: utc().slice(0, 7),
      ruleset_version: 'installation-test-v1', qualified_mau_count: 0, ...fields
    };
    body.commitment_hash = digest(message('installation-test', deployment_id, body.idempotency_key));
    return signed(batchPath, body, message('mau-batch-payload', body.kind, body.period, body.ruleset_version, 0, body.commitment_hash));
  }
  function qualified(deployment_id, period, count, revision = 1, supersedes_batch_id = '') {
    const kind = 'monthly-qmau';
    const ruleset_version = 'qmau-v1';
    const commitment_hash = digest(randomUUID());
    return signed(batchPath, {
      deployment_id, kind, period, ruleset_version, qualified_mau_count: count, commitment_hash, revision, supersedes_batch_id
    }, message('qmau-batch-payload', kind, period, ruleset_version, count, commitment_hash, revision, supersedes_batch_id));
  }
  function revenue(deployment_id, period, currencies, revision = 1, supersedes_batch_id = '') {
    const kind = 'daily-revenue';
    const ruleset_version = 'net-captured-revenue-v1';
    const commission_rate_basis_points = 500;
    const rows = currencies ?? [];
    const payload = message('revenue-batch-payload', kind, period, revision, supersedes_batch_id, ruleset_version,
      commission_rate_basis_points, rows.length, ...rows.flatMap(row => [
        row.currency_code, row.fraction_digits, row.captured_minor, row.refunded_minor, row.net_minor,
        row.commission_basis_minor, row.estimated_commission_minor, row.payment_count
      ]));
    return signed(revenuePath, { deployment_id, kind, period, revision, supersedes_batch_id, ruleset_version,
      commission_rate_basis_points, currencies }, payload);
  }
  return { fingerprint, signed, registration, installation, qualified, revenue };
}
