import { toWebSocketUrl } from '@fssrepository/myscoutee-e2e/shared/websocket.mjs';

export async function openCallSocket(base, chatId, headers) {
  const params = {
    chatId, userId: headers['X-Demo-User-Id'], sessionKind: headers['X-App-Session-Kind'],
    sessionId: headers['X-App-Session-Id']
  };
  const socket = new WebSocket(toWebSocketUrl(base, '/api/activities/chats/ws', params));
  const messages = [], waiters = [];
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    const waiter = waiters.find(item => item.predicate(message));
    if (waiter) { waiters.splice(waiters.indexOf(waiter), 1); clearTimeout(waiter.timer); waiter.resolve(message); }
    else messages.push(message);
  });
  const take = predicate => {
    const index = messages.findIndex(predicate);
    if (index >= 0) return Promise.resolve(messages.splice(index, 1)[0]);
    return new Promise((resolve, reject) => {
      const waiter = { predicate, resolve, timer: setTimeout(() => { waiters.splice(waiters.indexOf(waiter), 1); reject(new Error('WebSocket event timeout')); }, 12_000) };
      waiters.push(waiter);
    });
  };
  await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', () => reject(new Error('Socket connection failed')), { once: true }); });
  const send = call => socket.send(JSON.stringify({ type: 'call', call }));
  return { socket, send, take };
}
