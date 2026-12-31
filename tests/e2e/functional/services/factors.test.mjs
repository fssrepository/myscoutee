import assert from 'node:assert/strict';
import { createHash, createHmac, generateKeyPairSync, randomBytes, sign } from 'node:crypto';
import { test } from 'node:test';
import { localService } from './local-service.mjs';

function otp(secret, counter) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const bits = [...secret.replace(/=+$/, '')].map(char => {
    const n = alphabet.indexOf(char);
    assert.ok(n >= 0);
    return n.toString(2).padStart(5, '0');
  }).join('');
  const key = Buffer.from(bits.match(/.{8}/g).map(byte => parseInt(byte, 2)));
  const message = Buffer.alloc(8);
  message.writeBigUInt64BE(BigInt(counter));
  const digest = createHmac('sha1', key).update(message).digest();
  return String((digest.readUInt32BE(digest.at(-1) & 15) & 0x7fffffff) % 1000000).padStart(6, '0');
}

async function registerPasskey(post) {
  const origin = 'http://localhost:18083';
  const hash = data => createHash('sha256').update(data).digest();
  const rp = hash('localhost');
  const { privateKey, publicKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const { x, y } = publicKey.export({ format: 'jwk' });
  const rawId = randomBytes(32);
  const id = rawId.toString('base64url');
  const credential = { id, rawId: id, type: 'public-key' };
  const makeClient = (type, begin) => Buffer.from(JSON.stringify({
    type, origin, challenge: begin.options.publicKey.challenge
  }));
  const path = '/v1/users/passkey/passkeys';
  const begin = await post(`${path}/register/begin`);
  const client = makeClient('webauthn.create', begin);
  // A single ES256 credential with a zero AAGUID and none attestation.
  const cose = Buffer.concat([Buffer.from('a5010203262001215820', 'hex'), Buffer.from(x, 'base64url'),
    Buffer.from('225820', 'hex'), Buffer.from(y, 'base64url')]);
  const authData = Buffer.concat([rp, Buffer.from([0x45, 0, 0, 0, 0]), Buffer.alloc(16),
    Buffer.from([0, rawId.length]), rawId, cose]);
  const attestation = Buffer.concat([Buffer.from('\xa3\x63fmt\x64none\x67attStmt\xa0\x68authData\x58', 'latin1'),
    Buffer.from([authData.length]), authData]);
  const registered = await post(`${path}/register/finish`, {
    ...credential, response: { clientDataJSON: client.toString('base64url'),
      attestationObject: attestation.toString('base64url'), transports: ['internal'] }
  }, begin.ceremony_id);
  assert.equal(registered.valid, true);
  return async () => {
    const challenge = await post(`${path}/authenticate/begin`);
    const data = makeClient('webauthn.get', challenge);
    const auth = Buffer.concat([rp, Buffer.from([5, 0, 0, 0, 1])]);
    const signature = sign('sha256', Buffer.concat([auth, hash(data)]), privateKey);
    const result = await post(`${path}/authenticate/finish`, {
      ...credential, response: { clientDataJSON: data.toString('base64url'), authenticatorData: auth.toString('base64url'),
        signature: signature.toString('base64url'), userHandle: null }
    }, challenge.ceremony_id);
    assert.equal(result.valid, true);
  };
}

test('Recovery rotation, HOTP counter and passkey survive a 2FA restart', async t => {
  const token = randomBytes(32).toString('hex');
  const { http, restart } = await localService(t, {
    repository: 'myscoutee-2fa', command: './cmd/myscoutee-2fa',
    configure: ({ dir, address }) => ({
      MFA_LISTEN_ADDR: address, MFA_DB_PATH: `${dir}/mfa.db`, MFA_API_TOKEN: token,
      MFA_ENCRYPTION_KEY: randomBytes(32).toString('base64')
    }),
    healthy: data => data.ok
  });
  async function post(path, json, ceremony) {
    const headers = { Authorization: `Bearer ${token}` };
    if (ceremony) headers['X-Ceremony-ID'] = ceremony;
    return (await http.post(path, { headers, json })).data;
  }
  const verify = async (user, method, code) => (await post(`/v1/users/${user}/verify`, { method, code })).valid;
  const totp = await post('/v1/users/time/totp/enrollment');
  const previous = await post('/v1/users/time/totp/confirm', { code: otp(totp.secret, Math.floor(Date.now() / 30000)) });
  const current = await post('/v1/users/time/recovery-codes/rotate');
  const hotp = await post('/v1/users/counter/hotp/enrollment');
  await post('/v1/users/counter/hotp/confirm', { code: otp(hotp.secret, 0) });
  assert.equal(await verify('counter', 'hotp', otp(hotp.secret, 3)), true);
  const authenticate = await registerPasskey(post);
  await restart();
  assert.equal(await verify('time', 'recovery_code', previous.recovery_codes[1]), false);
  assert.equal(await verify('time', 'recovery_code', current.recovery_codes[0]), true);
  assert.equal(await verify('counter', 'hotp', otp(hotp.secret, 3)), false);
  assert.equal(await verify('counter', 'hotp', otp(hotp.secret, 4)), true);
  await authenticate();
});
