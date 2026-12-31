import assert from 'node:assert/strict';
import { randomUUID, verify } from 'node:crypto';
import { registry } from './registry.mjs';
import { apiError, canonical, deployment, digest, message, readIdentity, registerPath, zeroHash } from './registry-protocol.mjs';

export const path = '/v1/operator/actions';
export const leaderboard = '/v1/leaderboard';
export const draft = legal_name => ({
  legal_name, registration_number: 'REG-2026-001', jurisdiction: 'Slovakia',
  registered_address: 'Main Street 1, 811 01 Bratislava, Slovakia', website: 'https://operator.example.test',
  verification_contact_name: 'Review Contact', verification_contact_role: 'Director',
  verification_contact_email: 'review@example.test', authority_attested: true
});

export async function operators(t) {
  const server = await registry(t);
  const { http, cli, scope } = server;
  const { key, registry_key_id } = await readIdentity(server);
  let index = 0;
  let previous = zeroHash;
  async function submit(json) {
    const { data } = await http.post(path, { json, expectedStatus: 201 });
    const r = data.receipt;
    assert.equal(data.duplicate, false);
    assert.partialDeepStrictEqual(r, { audit_index: ++index, previous_audit_hash: previous, deployment_id: json.deployment_id,
      action: json.action, registry_scope: scope, registry_key_id });
    const ids = [r.action_id, r.deployment_id, r.subject_deployment_id, r.related_deployment_id, r.action];
    const fields = [r.accepted_at, r.claim_state, r.group_id, r.link_id, r.token_id, r.client_token_hash];
    const version = r.source_claim_action_id ? 'v2' : 'v1';
    if (version === 'v2') fields.push(r.source_claim_action_id, r.source_private_record_hash);
    fields.push(r.token_expires_at);
    assert.equal(r.audit_hash, digest(canonical('operator-audit-' + version, index, ...ids, json.payload_hash, ...fields, previous)));
    const signed = canonical('operator-action-receipt-' + version, index, r.audit_hash, previous, ...ids, ...fields, scope, registry_key_id);
    assert.ok(verify(null, signed, key, Buffer.from(r.signature, 'base64')));
    previous = r.audit_hash;
    return r;
  }
  async function register() {
    const client = deployment(scope);
    const { deployment_id: id } = (await http.post(registerPath, { json: client.registration(), expectedStatus: 201 })).data;
    function request(action, q = {}) {
      const payload = action === 'claim'
        ? canonical('operator-claim-payload-v2', action, q.legal_name, q.registration_number, q.jurisdiction, q.registered_address,
          q.website, q.verification_contact_name, q.verification_contact_role, q.verification_contact_email,
          q.authority_attested ?? false, q.operator_avatar_url)
        : message('operator-action-payload', action, q.operator_name, q.operator_avatar_url,
          q.client_token ? digest(q.client_token) : '', q.token_ttl_seconds ?? 0, q.token_id, q.link_id);
      return client.signed(path, { deployment_id: id, action, ...q }, payload);
    }
    const act = (...args) => submit(request(...args));
    const claim = name => act('claim', draft(name));
    const issue = () => act('issue-client-token', { token_ttl_seconds: 600 });
    const detail = () => cli('show-operator-claim', '--deployment-id', id);
    async function status() {
      const reply = await http.get('/v1/operator/claims/' + id);
      assert.doesNotMatch(reply.text, /review@example\.test|Main Street|REG-2026-001/);
      const s = reply.data.status;
      const signed = canonical('operator-claim-status-receipt-v2', id, s.claim_action_id, s.claim_audit_index,
        s.claim_audit_hash, s.group_id, s.legal_name, s.verification_status, s.submitted_at, s.review_id,
        s.review_index ?? 0, s.review_hash, s.approved_at, s.eligibility_status, s.eligibility_id,
        s.eligibility_index ?? 0, s.eligibility_hash, scope, registry_key_id);
      assert.ok(verify(null, signed, key, Buffer.from(s.signature, 'base64')));
      return s;
    }
    async function approve() {
      const s = await status();
      const subject = ['--deployment-id', id, '--claim-action-id', s.claim_action_id, '--group-id', s.group_id,
        '--legal-name', s.legal_name];
      const args = ['approve-operator-claim', ...subject, '--reviewer-id', 'network-review-team',
        '--review-reference', 'case:e2e-review', '--idempotency-key', randomUUID()];
      const result = cli(...args);
      assert.deepEqual(cli(...args), { ...result, duplicate: true });
      assert.equal((await status()).verification_status, 'APPROVED');
      return subject;
    }
    return { client, id, request, act, claim, issue, detail, status, approve };
  }
  const conflict = (json, code) => apiError(http.post(path, { json, expectedStatus: 409 }), code);
  const page = async (params = {}, target = leaderboard) => (await http.get(target, { params })).data;
  return { ...server, register, submit, conflict, page };
}
