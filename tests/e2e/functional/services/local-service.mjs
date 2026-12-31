import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { createHttpClient } from '@fssrepository/myscoutee-e2e/shared/http.mjs';

// Restart tests own their process, port and data. Never restart a shared stack.
export async function localService(t, { repository, command, configure, healthy, args = [] }) {
  const dir = await mkdtemp(join(tmpdir(), 'myscoutee-e2e-'));
  const binary = join(dir, 'server');
  let child;
  async function stop() {
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    const exited = once(child, 'exit');
    child.kill('SIGTERM');
    const timer = setTimeout(() => child.kill('SIGKILL'), 7000);
    try {
      await exited;
    } finally {
      clearTimeout(timer);
    }
  }
  t.after(async () => {
    try { await stop(); } finally { await rm(dir, { recursive: true, force: true }); }
  });
  const cwd = new URL(`../../../../../${repository}/`, import.meta.url);
  execFileSync('go', ['build', '-mod=readonly', '-o', binary, command], { cwd });
  const listener = createServer().listen(0, '127.0.0.1');
  await once(listener, 'listening');
  const address = `127.0.0.1:${listener.address().port}`;
  const baseUrl = `http://${address}`;
  await new Promise(resolve => listener.close(resolve));
  const env = configure({ dir, address, baseUrl });
  const http = createHttpClient({ baseUrl, timeoutMs: 5000 });

  async function restart() {
    await stop();
    child = spawn(binary, args, { cwd: dir, env, stdio: ['ignore', 'ignore', 'inherit'] });
    await once(child, 'spawn');
    for (let attempt = 0; attempt < 100; attempt++) {
      if (child.exitCode !== null || child.signalCode !== null) throw Error(`${repository} exited during startup`);
      const reply = await http.get('/healthz', { timeoutMs: 500 }).catch(() => null);
      if (reply && healthy(reply.data)) return;
      await delay(50);
    }
    throw Error(`${repository} failed to become healthy`);
  }
  await restart();
  function run(argv, { input, environment } = {}) {
    return execFileSync(binary, argv, {
      cwd: dir, env: { ...env, ...environment }, input, encoding: 'utf8',
      timeout: 15000, stdio: 'pipe'
    });
  }
  return { http, restart, stop, baseUrl, run, dir };
}
