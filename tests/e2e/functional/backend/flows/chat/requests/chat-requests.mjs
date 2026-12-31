import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { assert } from '@fssrepository/myscoutee-e2e/shared/assertions.mjs';
import { runE2eMongo } from '../../../../../mongo-fixture.mjs';
import { queryE2eMongo } from '../../../lib/e2e-fixtures.mjs';
import { openCallSocket } from '../call-signaling/call-socket.mjs';

export async function assertResponse({ ctx, request, result }) {
  const { http, vars } = ctx;
  const observer = request.headers;
  const responder = { ...observer, 'X-App-Session-Id': randomUUID() };
  const second = await http.post(request.path, {
    headers: responder, json: { provider: 'demo', attemptId: randomUUID() }
  });
  assert(result.data.accepted && second.data.accepted, 'Both recipient sessions should be active');
  const demo = id => ({ 'X-App-Session-Kind': 'demo', 'X-Demo-User-Id': id });
  const sender = { ...demo(vars.sender), 'X-App-Session-Id': randomUUID() };
  const login = await http.post(request.path, { headers: sender, json: { provider: 'demo', attemptId: randomUUID() } });
  assert(login.data.accepted, 'Caller session should be active');
  const other = demo(vars.other);
  const decliner = demo(vars.decliner);
  const contacts = '/api/navigator/contacts';
  const access = '/api/navigator/chat-access';
  const chats = '/api/activities/chats';
  const change = async (headers, peer, json, expectedStatus = 200) => (await http.request('PUT',
    `/api/navigator/chat-access/${peer}`, { headers, json, expectedStatus })).data;
  const inviteGroup = async (userIds, message) => {
    const { data } = await http.post('/api/activities/events/members/invite', {
      headers: sender, expectedStatus: 200,
      json: { owner: { ownerType: 'chat', ownerId: randomUUID() }, userIds, message }
    });
    return data.chat.id;
  };
  const send = (id, text) => http.post(`${chats}/${id}/messages`, {
    headers: sender, params: { userId: vars.sender }, json: { text, attachments: [] }, expectedStatus: 200
  });
  const history = async (headers, id, expected) => {
    const { data } = await http.get(`${chats}/${id}/messages`, {
      headers, params: { userId: headers['X-Demo-User-Id'] }, expectedStatus: 200
    });
    const texts = data.items.map(item => item.text);
    assert(texts.length === expected.length && expected.every(text => texts.includes(text)),
      'Joined members should see each message once', texts);
  };
  const pending = async (headers, count, from = vars.sender) => {
    const snapshot = await http.post('/api/auth/me/realtime/long-poll', {
      headers, json: { userId: headers['X-Demo-User-Id'], cursor: null }, expectedStatus: 200
    });
    const { counters } = snapshot.data;
    assert(counters.contactRequestsPending === count, 'Realtime pending count should match', counters);
    const { data } = await http.get(access, { headers, expectedStatus: 200 });
    assert(data.contacts.length === 0, 'Chat requests must leave the address book empty');
    const rows = data.records.filter(row => !row.eventId && row.status === 'pending' && row.requestedBy === from);
    assert(data.pendingCount === count && rows.length === count, 'Pending list should match its badge', data);
    return rows[0];
  };
  const rooms = async (headers, ids) => {
    const { data } = await http.get(`${chats}/page`, {
      headers, expectedStatus: 200,
      params: { userId: headers['X-Demo-User-Id'], contextFilter: 'all', sort: 'date', sortDirection: 'desc', limit: 12 }
    });
    assert(data.total === ids.length && data.items.length === ids.length && ids.every(id => data.items.some(room => room.id === id)),
      'Only joined rooms should be listed once', data.items.map(room => room.id));
    return data.items;
  };

  const openContact = expectedStatus => http.post(`${chats}/contact`, {
    headers: sender, json: { targetUserId: vars.recipient }, expectedStatus
  });
  await pending(observer, 0);
  await change(sender, vars.outsideWorkspace, { action: 'request' }, 404);
  const direct = (await change(sender, vars.recipient, { action: 'request', message: 'Hello' })).chat;
  const email = 'private@example.test';
  const saved = await http.request('PUT', contacts, {
    headers: sender, expectedStatus: 200, json: { userId: vars.sender, contacts: [{
      id: vars.recipient, userId: vars.recipient, name: 'Saved contact',
      methods: [{ id: randomUUID(), type: 'email', value: email }]
    }] }
  });
  assert(saved.data[0]?.methods?.[0]?.value === email, 'The sender should retain the private address');
  for (let retry = 0; retry < 2; retry++) {
    await change(sender, vars.recipient, { action: 'request' });
  }
  await openContact(403);
  await rooms(sender, [direct.id]);
  await rooms(observer, []);
  const invitation = await pending(observer, 1);
  assert(Number.isInteger(invitation.version) && invitation.contact.methods.length === 0,
    'The recipient should receive a versioned invitation without private contact methods');
  await send(direct.id, 'Second');
  await send(direct.id, 'Third');
  const approval = { action: 'approve', version: invitation.version };
  await change(sender, vars.recipient, approval, 403);
  await change(responder, vars.sender, { ...approval, version: invitation.version + 1 }, 409);
  assert((await pending(observer, 1)).version === invitation.version, 'A stale decision must preserve the invitation');
  const badge = await queryE2eMongo(ctx,
    `db.users.findOne(${JSON.stringify({ userId: vars.recipient })}).contactRequestsPending`);
  assert(badge === 1, 'Rejected decisions must preserve the stored pending count');
  await rooms(observer, []);
  const accepted = await change(responder, vars.sender, approval);
  assert(accepted.chat?.id === direct.id, 'Approval should join the existing room');
  await change(responder, vars.sender, approval);
  await pending(observer, 0);
  const approved = (await http.get(access, { headers: observer, expectedStatus: 200 })).data;
  assert(approved.records.length === 1 && approved.records[0].status === 'approved',
    'Replaying approval should preserve one approved record');
  await openContact(200);
  await openContact(200);
  const counts = await queryE2eMongo(ctx, `({
    requests: db.userNotifications.countDocuments(${JSON.stringify({ recipientUserId: vars.recipient, kind: 'contact-chat-requested' })}),
    approvals: db.userNotifications.countDocuments(${JSON.stringify({ recipientUserId: vars.sender, kind: 'contact-chat-approved' })}),
    copies: db.chats.countDocuments(${JSON.stringify({ channelType: 'contact', memberIds: [vars.sender, vars.recipient] })})
  })`);
  assert(counts.requests === 1 && counts.approvals === 1 && counts.copies === 2,
    'Retries should leave one alert per action and one room copy per member', counts);
  await http.request('DELETE', `${contacts}/${vars.recipient}`, {
    headers: sender, json: { userId: vars.sender }, expectedStatus: 200
  });
  await rooms(observer, [direct.id]);
  await history(observer, direct.id, ['Hello', 'Second', 'Third']);

  const groupChatId = await inviteGroup([vars.recipient, vars.other]);
  const firstInvite = await pending(observer, 1);
  const otherInvite = await pending(other, 1);
  assert(firstInvite.groupChatId === groupChatId && otherInvite.groupChatId === groupChatId,
    'The invitations should point at one common room');
  await change(responder, vars.sender, { action: 'reject', groupChatId, version: firstInvite.version });
  await pending(observer, 0);
  await rooms(observer, [direct.id]);
  await pending(other, 1);
  await change(other, vars.sender, { action: 'approve', groupChatId, version: otherInvite.version });
  await rooms(other, [groupChatId]);
  await rooms(sender, [direct.id, groupChatId]);

  const shared = await inviteGroup([vars.recipient, vars.other, vars.decliner], 'Group hello');
  await send(shared, 'More news');
  const first = await pending(observer, 1);
  const third = await pending(other, 1);
  const last = await pending(decliner, 1);
  await Promise.all([
    change(responder, vars.sender, { action: 'approve', groupChatId: shared, version: first.version }),
    change(other, vars.sender, { action: 'approve', groupChatId: shared, version: third.version })
  ]);
  assert((await pending(decliner, 1)).version === last.version, 'The third invitation should be unchanged');
  await change(decliner, vars.sender, { action: 'reject', groupChatId: shared, version: last.version });
  await rooms(decliner, []);
  await http.get(`${chats}/${shared}/messages`, {
    headers: decliner, params: { userId: vars.decliner }, expectedStatus: 404
  });
  const members = [vars.sender, vars.recipient, vars.other];
  for (const [headers, previous] of [[sender, [direct.id, groupChatId]], [observer, [direct.id]], [other, [groupChatId]]]) {
    await pending(headers, 0);
    const rows = await rooms(headers, [...previous, shared]);
    const { memberIds } = rows.find(row => row.id === shared);
    assert(memberIds.length === members.length && members.every(id => memberIds.includes(id)),
      'Only the sender and both accepting recipients should be in the room', memberIds);
    await history(headers, shared, ['Group hello', 'More news']);
  }
  await pending(decliner, 0);

  const empty = (await change(sender, vars.decliner, { action: 'request' })).chat;
  const invite = await pending(decliner, 1);
  await change(decliner, vars.sender, { action: 'approve', version: invite.version });
  await pending(decliner, 0);
  await rooms(decliner, [empty.id]);
  await history(decliner, empty.id, []);
  await verifyPrivateContactDeletion(ctx, sender, decliner);
  await send(empty.id, 'Still approved');
  await history(decliner, empty.id, ['Still approved']);

  const inbox = async () => (await http.get('/api/notifications', {
    headers: observer, params: { bucket: 'all' }, expectedStatus: 200
  })).data;
  const alerts = await inbox();
  const prior = alerts.records.find(row => row.senderUserId === vars.sender && row.kind === 'contact-chat-requested');
  assert(prior, 'A prior alert from the sender is required to exercise block privacy');
  const clients = [];
  try {
    const callId = randomUUID();
    for (const headers of [sender, observer, responder]) {
      const client = await openCallSocket(http.baseUrl, direct.id, headers);
      clients.push(client);
      client.send({ action: 'configuration' });
      const config = await client.take(m => m.kind === 'configuration');
      assert(config.available, 'Call signaling should be available');
      client.send({ action: 'join', callId, clientId: randomUUID(), nodeId: config.nodes[0].id, bundle: 'YQ==' });
      await clients[0].take(m => m.kind === 'roster' && m.participants.length === clients.length);
    }
    await Promise.all([
      ...clients.slice(1).map(({ socket }) => once(socket, 'close', { signal: AbortSignal.timeout(6000) })),
      change(responder, vars.sender, { action: 'block' })
    ]);
    const remaining = await clients[0].take(m => m.kind === 'roster' && m.participants.length === 1);
    assert(remaining.participants[0].userId === vars.sender, 'Only the other caller stays connected');
    await rooms(observer, [shared]);
    const hidden = await inbox();
    assert(!hidden.records.some(row => row.senderUserId === vars.sender) && hidden.total < alerts.total,
      'A blocked sender must disappear from inbox rows and totals');
    const sync = await http.post('/api/notifications/sync', {
      headers: responder, expectedStatus: 200, json: { bucket: 'all', knownItems: [{ id: prior.id, revision: prior.revision }] }
    });
    assert(sync.data.removedIds.includes(prior.id), 'An open inbox must discard the previous alert');
    await http.post(`/api/notifications/${prior.id}/read`, { headers: responder, json: {}, expectedStatus: 404 });
    const sent = await send(direct.id, 'After block');
    await history(sender, direct.id, ['Hello', 'Second', 'Third', 'After block']);
    const filter = { entityId: direct.id, recipientUserIds: vars.recipient, 'payload.messageId': sent.data.id };
    assert(await queryE2eMongo(ctx, `db.notificationOutbox.countDocuments(${JSON.stringify(filter)})`) === 0,
      'The blocker must not receive a notification for the new message');
    await change(responder, vars.sender, { action: 'unblock' });
    const restored = await inbox();
    assert(restored.records.some(row => row.id === prior.id && row.readAtIso === prior.readAtIso),
      'Unblocking should restore the original read state');
    await rooms(observer, [shared]);
    await http.post(`${chats}/${direct.id}/messages`, {
      headers: observer, params: { userId: vars.recipient }, json: { text: 'Archived', attachments: [] }, expectedStatus: 403
    });
  } finally {
    for (const client of clients) client.socket.close();
  }
  const fresh = (await change(sender, vars.recipient, { action: 'request' })).chat;
  assert(fresh.id !== direct.id, 'Unblocking must not reuse the previous room');
  const next = await pending(observer, 1);
  await change(responder, vars.sender, { action: 'approve', version: next.version });
  await rooms(observer, [shared, fresh.id]);
  await history(observer, fresh.id, []);
  await history(sender, direct.id, ['Hello', 'Second', 'Third', 'After block']);

  const leave = (headers, id) => http.post(`${chats}/${id}/leave`, { headers, json: {}, expectedStatus: 200 });
  const media = { id: randomUUID(), type: 'image', url: 'https://example.com/photo.jpg', mimeType: 'image/jpeg' };
  const original = (await http.post(`${chats}/${fresh.id}/messages`, {
    headers: sender, params: { userId: vars.sender }, expectedStatus: 200,
    json: { text: 'Before leaving', attachments: [media] }
  })).data;
  const probe = await openCallSocket(http.baseUrl, fresh.id, responder);
  try {
    probe.socket.send('{');
    const invalid = await probe.take(frame => frame.type === 'error');
    assert(invalid.chatId === fresh.id && invalid.error === 'Invalid chat request.',
      'Malformed chat text must return a room-specific error', invalid);
    const closed = once(probe.socket, 'close', { signal: AbortSignal.timeout(6000) });
    probe.socket.send(new Uint8Array([1]));
    await closed;
  } finally {
    probe.socket.close();
  }
  const secondSession = await openCallSocket(http.baseUrl, fresh.id, responder);
  let left;
  try {
    [left] = await Promise.all([
      leave(observer, fresh.id),
      once(secondSession.socket, 'close', { signal: AbortSignal.timeout(6000) })
    ]);
  } finally {
    secondSession.socket.close();
  }
  const retry = await leave(responder, fresh.id);
  await change(responder, vars.sender, { action: 'approve', version: next.version }, 409);
  assert(left.data.chats === retry.data.chats && left.data.chatCounters.contacts === retry.data.chatCounters.contacts,
    'A second leave should return the same counters');
  await rooms(observer, [shared]);
  const reply = await http.post(`${chats}/${fresh.id}/messages`, {
    headers: sender, params: { userId: vars.sender }, expectedStatus: 200,
    json: { text: 'Alone', replyTo: { id: original.id, text: original.text, sender: original.sender } }
  });
  assert(reply.data.replyTo?.text === original.text, 'The reply should initially show the original message');
  await history(sender, fresh.id, ['Before leaving', 'Alone']);
  const filter = { entityId: fresh.id, recipientUserIds: vars.recipient, 'payload.messageId': reply.data.id };
  assert(await queryE2eMongo(ctx, `db.notificationOutbox.countDocuments(${JSON.stringify(filter)})`) === 0,
    'No alert should reach a departed member');
  const reload = async () => (await http.get(`${chats}/${fresh.id}/messages`, {
    headers: responder, params: { userId: vars.recipient, targetMessageId: original.id }, expectedStatus: 200
  })).data;
  const snapshot = await reload();
  assert(!snapshot.read && snapshot.total === 1 && snapshot.items[0].attachments[0]?.url === media.url,
    'Opening the original notification in another session should retain only media available at departure');
  const archived = await queryE2eMongo(ctx, `db.chats.findOne(${JSON.stringify({id: fresh.id, ownerUserId: vars.recipient})})`);
  assert(archived?.archivedAtIso && !archived.unread && archived.lastMessage === 'Before leaving',
    'The departed user keeps the last preview without unread messages');
  await http.post(`${chats}/${fresh.id}/messages/${original.id}/delete`, {
    headers: sender, params: { userId: vars.sender }, expectedStatus: 200
  });
  const preview = await queryE2eMongo(ctx, `db.chats.findOne(${JSON.stringify({id: fresh.id, ownerUserId: vars.recipient})})`);
  const quote = await queryE2eMongo(ctx, `db.chatMessages.findOne(${JSON.stringify({chatId: fresh.id, id: reply.data.id})}).replyTo`);
  assert(preview.lastMessage === 'Message unavailable' && preview.archivedAtIso === archived.archivedAtIso
    && quote.text === 'Message unavailable' && !quote.senderId, 'Deletion must redact the archived preview and the quote');
  assert(!(await reload()).items[0].attachments?.length, 'Deleted media must disappear from the archive');
  await leave(sender, fresh.id);
  await rooms(sender, [direct.id, groupChatId, shared, empty.id]);
  const pendingRoom = (await change(sender, vars.recipient, { action: 'request' })).chat;
  await pending(observer, 1);
  await leave(sender, pendingRoom.id);
  await pending(observer, 0);
  await rooms(observer, [shared]);
  await leave(observer, shared);
  await rooms(observer, []);
  const remainingRooms = await rooms(other, [groupChatId, shared]);
  const remaining = remainingRooms.find(row => row.id === shared).memberIds;
  assert(remaining.length === 2 && !remaining.includes(vars.recipient), 'Only the departing group member should be removed', remaining);
  await send(shared, 'Still here');
  await history(other, shared, ['Group hello', 'More news', 'Still here']);
  const add = () => http.post(`${chats}/${shared}/members`, {
    headers: sender, json: { userIds: [vars.recipient] }, expectedStatus: 200
  });
  await add();
  const again = await pending(observer, 1);
  await add();
  assert((await pending(observer, 1)).version === again.version, 'Repeated invitations preserve the pending request');
  await rooms(observer, []);
  await change(responder, vars.sender, { action: 'approve', groupChatId: shared, version: again.version });
  await rooms(observer, [shared]);
  await history(observer, shared, ['Group hello', 'More news', 'Still here']);

  // Neither recipient opens the new message before leaving.
  const unread = (await send(shared, 'Unread original')).data;
  const path = `${chats}/${shared}/messages/${unread.id}`;
  const edit = text => http.post(`${path}/edit`, {
    headers: sender, params: { userId: vars.sender }, json: { text }, expectedStatus: 200
  });
  await leave(observer, shared);
  await edit('First edit');
  await leave(other, shared);
  await edit('Second edit');
  const later = (await send(shared, 'After both left')).data;
  for (const [headers, expected, total] of [[observer, 'Unread original', 4], [other, 'First edit', 4], [sender, 'Second edit', 5]]) {
    const params = { userId: headers['X-Demo-User-Id'], limit: 1, targetMessageId: unread.id };
    const { data } = await http.get(`${chats}/${shared}/messages`, { headers, params, expectedStatus: 200 });
    assert(data.total === total && data.items.length === 1 && data.items[0].text === expected && !data.items[0].previousText,
      'A message jump must return exactly the version available at departure', data);
    if (headers !== sender) {
      assert(!data.read, 'Archived messages must not become read');
      await http.get(`${chats}/${shared}/messages`, {
        headers, params: { ...params, targetMessageId: later.id }, expectedStatus: 404
      });
    }
  }
  await http.post(`${path}/delete`, { headers: sender, params: { userId: vars.sender }, expectedStatus: 200 });
  for (const headers of [observer, other]) {
    const { data } = await http.get(`${chats}/${shared}/messages`, {
      headers, params: { userId: headers['X-Demo-User-Id'], limit: 1 }, expectedStatus: 200
    });
    assert(data.items[0].deletedAtIso && !data.items[0].text, 'Deletion also clears the archived version');
  }

  const addToRoom = async (actor, target, targetHeaders) => {
    const from = actor['X-Demo-User-Id'];
    const inviteMember = () => http.post(`${chats}/${empty.id}/members`, {
      headers: actor, json: { userIds: [target] }, expectedStatus: 200
    });
    await inviteMember();
    const row = await pending(targetHeaders, 1, from);
    await inviteMember();
    assert((await pending(targetHeaders, 1, from)).version === row.version, 'Retry must preserve the initial invitation');
    const decision = { action: 'approve', version: row.version, groupChatId: empty.id };
    await change(targetHeaders, from, decision);
    await change(targetHeaders, from, decision);
    await pending(targetHeaders, 0);
    return row;
  };
  const creation = () => queryE2eMongo(ctx,
    `db.chats.find(${JSON.stringify({id: empty.id})},{ownerUserId:1,createdBy:1,createdAtIso:1,groupCreatedBy:1,groupCreatedAtIso:1,invitedByUserId:1,invitedAtIso:1}).toArray()`);
  const expansion = await addToRoom(decliner, vars.other, other);
  const expandedAt = (await creation())[0].groupCreatedAtIso;
  const finalInvite = await addToRoom(other, vars.recipient, responder);
  await send(empty.id, 'All four');
  await history(observer, empty.id, ['Still approved', 'All four']);
  const copies = await creation();
  assert(copies.length === 4 && expandedAt && copies.every(row =>
    row.createdBy === vars.sender && row.createdAtIso === invite.requestedAtIso &&
    row.groupCreatedBy === vars.decliner && row.groupCreatedAtIso === expandedAt),
    'The original requester and the first person to expand the room must be preserved', copies);
  for (const [member, invitation] of [[vars.decliner, invite], [vars.other, expansion], [vars.recipient, finalInvite]]) {
    const row = copies.find(item => item.ownerUserId === member);
    assert(row.invitedByUserId === invitation.requestedBy && row.invitedAtIso === invitation.requestedAtIso,
      'Each joining member must retain the actual invitation', row);
  }
  const currentRoom = async () => (await rooms(observer, [empty.id]))[0];
  const joined = await currentRoom();
  assert(joined.invitedByUserId === vars.other && joined.members.some(member => member.id === vars.other),
    'The row must identify the inviter rather than the creator or the last sender');
  const save = (headers, ids) => http.request('PUT', contacts, {
    headers, expectedStatus: 200, json: { userId: headers['X-Demo-User-Id'], contacts: ids.map(id => ({ id, userId: id })) }
  });
  const checkContacts = async (headers, expected) => {
    const userId = headers['X-Demo-User-Id'];
    const page = await http.get(contacts, { headers, expectedStatus: 200 });
    const snapshot = await http.get(access, { headers, expectedStatus: 200 });
    for (const rows of [page.data, snapshot.data.contacts]) {
      assert(rows.length === expected.length && rows.every(item => expected.includes(item.userId)),
        'The address book and chat snapshot should agree after reload', rows);
    }
    const count = await queryE2eMongo(ctx, `db.users.findOne(${JSON.stringify({userId})}).activities.contacts`);
    assert(count === expected.length, 'Contact count must include only visible entries', count);
  };
  await save(observer, [vars.other]);
  await save(other, [vars.recipient]);
  await save(sender, [vars.other, vars.recipient]);
  await change(responder, joined.invitedByUserId, { action: 'block' });
  await checkContacts(observer, []);
  await checkContacts(other, []);
  await checkContacts(sender, [vars.other, vars.recipient]);
  await save(observer, [vars.decliner]);
  await http.request('DELETE', `${contacts}/${vars.recipient}`, {
    headers: other, json: { userId: vars.other }, expectedStatus: 200
  });
  assert(!(await currentRoom()).invitedByUserId, 'The same group must stay visible without another block action');
  const blocked = async headers => (await http.get('/api/navigator/contacts/blocked', {
    headers, expectedStatus: 200
  })).data;
  const list = await blocked(observer);
  assert(list.total === 1 && list.items[0].id === vars.other && (await blocked(other)).total === 0,
    'Only the last inviter should appear on the blocker’s list', list);
  assert(Object.keys(list.items[0]).every(key => ['id', 'name', 'initials', 'city', 'avatarUrl'].includes(key)),
    'The blocked list must not expose detailed profile data');
  const profile = async (headers, id) => (await http.get(`/api/navigator/contacts/${id}/profile`, {
    headers, expectedStatus: 200
  })).data;
  for (const [headers, target] of [[observer, vars.other], [other, vars.recipient]]) {
    const hidden = await profile(headers, target);
    assert(!hidden.user && !hidden.experiences.length && !hidden.hiddenFields.length,
      'Sharing an active group must not reveal a blocked profile');
    assert((await profile(sender, target)).user, 'Third member keeps normal profile access');
  }
  const pathToMessages = `${chats}/${empty.id}/messages`;
  const post = async (headers, text, replyTo) => (await http.post(pathToMessages, {
    headers, params: { userId: headers['X-Demo-User-Id'] }, json: { text, attachments: [], replyTo }, expectedStatus: 200
  })).data;
  const read = async headers => (await http.get(pathToMessages, {
    headers, params: { userId: headers['X-Demo-User-Id'] }, expectedStatus: 200
  })).data.items;
  for (const [author, reader, name, image] of [[responder, other, 'Chat Recipient', 'recipient.jpg'],
    [other, observer, 'Other Recipient', 'other.jpg']]) {
    const message = await post(author, 'In the group ' + name);
    const quote = await post(sender, 'Reply to ' + name, { id: message.id, text: message.text });
    const page = await read(reader);
    const original = page.find(item => item.id === message.id);
    assert(original?.senderName === name && original.senderImageUrl === image && !original.senderId &&
      page.find(item => item.id === quote.id)?.replyTo?.sender === name, 'An active group keeps the author and quote visible', original);
    const visible = (await read(sender)).find(item => item.id === message.id);
    assert(visible?.senderId === author['X-Demo-User-Id'], 'An unrelated member should retain normal access');
    const seen = (await read(author)).find(item => item.id === message.id).readBy;
    assert(seen.some(row => row.id === vars.sender) && !seen.some(row => row.id === reader['X-Demo-User-Id']),
      'Read receipts should exclude the blocked pair only', seen);
  }
  await leave(responder, empty.id);
  const closed = await read(observer);
  const former = closed.find(item => item.text === 'In the group Other Recipient');
  assert(former?.senderHidden && !former.senderName && !former.senderImageUrl &&
    closed.find(item => item.text === 'Reply to Other Recipient')?.replyTo?.sender === '',
    'The archived conversation should keep the text without the blocked author or quoted name');
  assert((await blocked(observer)).total === 1, 'Leaving the group must preserve the personal block');
  await change(responder, vars.other, { action: 'unblock' });
  await checkContacts(observer, [vars.other, vars.decliner]);
  await checkContacts(other, []);
  assert((await blocked(observer)).total === 0 && (await profile(observer, vars.other)).user &&
    (await profile(other, vars.recipient)).user, 'Removing the block restores profile access in both directions');
  await verifyArchivedPages(ctx, observer, shared);
}

async function verifyPrivateContactDeletion(ctx, sender, recipient) {
  const { http, vars } = ctx;
  const peerId = recipient['X-Demo-User-Id'];
  const path = '/api/navigator/contacts';
  for (const [headers, userId, peer] of [[sender, vars.sender, peerId], [recipient, peerId, vars.sender]]) {
    await http.request('PUT', path, {
      headers, json: { userId, contacts: [{ id: peer, userId: peer, name: 'Saved contact', methods: [] }] }, expectedStatus: 200
    });
  }
  const alerts = () => queryE2eMongo(ctx,
    `db.notificationOutbox.countDocuments(${JSON.stringify({ recipientUserIds: peerId })})`);
  const before = await alerts();
  await http.request('DELETE', `${path}/${peerId}`, {
    headers: sender, json: { userId: vars.sender }, expectedStatus: 200
  });
  const load = async headers => (await http.get(path, { headers, expectedStatus: 200 })).data;
  assert((await load(sender)).length === 0 && (await load(recipient)).some(item => item.userId === vars.sender),
    'Deleting a contact must only affect the owner’s address book');
  assert(await alerts() === before, 'Deleting a contact must not notify the other person');
}

async function verifyArchivedPages(ctx, headers, chatId) {
  const userId = headers['X-Demo-User-Id'];
  const filter = JSON.stringify({ id: chatId, ownerUserId: userId });
  const archived = await queryE2eMongo(ctx, `db.chats.findOne(${filter})`);
  const ids = Array.from({ length: 63 }, (_, i) => 'tied-' + String(i).padStart(3, '0')).reverse();
  const messages = ids.map(id => ({
    _id: chatId + ':' + id, chatId, id, sentAtIso: archived.archivedAtIso, text: id,
    senderAvatar: { id: ctx.vars.sender, initials: 'CS' }, readBy: []
  }));
  await runE2eMongo(ctx, `db.chatMessages.insertMany(${JSON.stringify(messages)})`);
  const page = async params => (await ctx.http.get(`/api/activities/chats/${chatId}/messages`, {
    headers, params: { userId, limit: 20, ...params }, expectedStatus: 200
  })).data;
  let cursor;
  const seen = [];
  do {
    const data = await page({ cursor });
    assert(!data.read && data.total === ids.length + 4, 'Archived pages must keep the departure cutoff');
    seen.push(...data.items.map(item => item.id));
    cursor = data.nextCursor;
  } while (cursor && seen.length <= ids.length);
  assert(!cursor && new Set(seen).size === ids.length + 4 && ids.every((id, i) => seen[i] === id),
    'Identical timestamps must not skip or duplicate messages at page boundaries');
  const target = await page({ targetMessageId: ids[20] });
  assert(target.items[0].id === ids[20], 'Jumping to the first message of the next page must resolve ties by ID');
  const after = await queryE2eMongo(ctx, `db.chats.findOne(${filter})`);
  assert(after.revision === archived.revision && !after.unread, 'Archived reads must leave the room unchanged');
}
