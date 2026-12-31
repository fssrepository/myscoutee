import assert from 'node:assert/strict';
import { join } from 'node:path';
import { localService } from './local-service.mjs';

export const identityPath = '/v1/registry/identity';

export async function registry(t, { demo = false, scope = demo ? 'demo:myscoutee' : 'e2e:standalone-registry' } = {}) {
  const instance = await localService(t, {
    repository: 'myscoutee-registry', command: '.', args: demo ? ['start-demo'] : [],
    configure: ({ dir, address, baseUrl }) => ({
      REGISTRY_LISTEN_ADDR: address,
      REGISTRY_SCOPE: scope,
      REGISTRY_DATABASE_PATH: join(dir, demo ? 'registry-demo.db' : 'registry.db'),
      REGISTRY_SIGNING_KEY_PATH: join(dir, demo ? 'demo-key.pem' : 'key.pem'),
      REGISTRY_GLOBAL_IDENTITY_VOPRF_KEYRING_PATH: join(dir, 'keyring.json'),
      REGISTRY_DEMO_SEED: String(demo),
      REGISTRY_HEALTHCHECK_URL: baseUrl + '/healthz',
      REGISTRY_SHUTDOWN_TIMEOUT: '3s'
    }),
    healthy: data => data?.status === 'ok' && data.registry_scope === scope
  });
  function rejected(args, pattern, options) {
    assert.throws(() => instance.run(args, options), error => {
      assert.equal(error.status, 1, error.message);
      assert.match(error.stdout + error.stderr, pattern);
      return true;
    });
  }
  return { ...instance, rejected, scope, cli: (...args) => JSON.parse(instance.run(args)) };
}
