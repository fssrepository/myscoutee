import { setTimeout as delay } from 'node:timers/promises';
import { assert } from '@fssrepository/myscoutee-e2e/shared/assertions.mjs';
import { e2eFixtureId, seedE2eProfiles, queryE2eMongo } from '../../../lib/e2e-fixtures.mjs';
import { runE2eMongo } from '../../../../../mongo-fixture.mjs';

export async function assertResponse({ ctx, request, result }) {
  const { http } = ctx;
  const { path, headers } = request;
  const rule = result.data;
  const sourceKey = 'jobs.process.randomGroups.sourceEventIds';
  assert(rule.enabled && rule.manualRunEnabled && !rule.parameters.some(p => p.key === sourceKey),
    'Expected the default random room rule in the E2E dataset');
  const id = label => e2eFixtureId(ctx, 'room-' + label);
  const [a, b, hidden, waiting] = ['a', 'b', 'hidden', 'waiting'].map(id);
  const selected = id('selected');
  const members = [a, b];
  const users = [a, b, hidden, waiting];
  await seedE2eProfiles(ctx, users.map(user => ({
    id: user, name: user, initials: 'RM', gender: user === a ? 'woman' : 'man',
    profileStatus: user === hidden ? 'friends only' : 'public'
  })));
  const events = [selected, id('other'), id('small'), id('inactive')].map(sourceId => ({
    sourceId, syncKey: sourceId, status: sourceId === id('inactive') ? 'D' : 'A', title: 'Meet', capacityMax: 4,
    subEvents: [{ id: 'stage', stageStatus: 'A', tournamentGroupCapacityMin: 2, tournamentGroupCapacityMax: 2 }]
  }));
  const roster = events.flatMap(({ sourceId }) => users.map(userId => ({
    ownerType: 'event', ownerId: sourceId, userId, syncKey: sourceId + '-' + userId,
    status: userId === waiting || (userId === b && sourceId === id('small')) ? 'pending' : 'accepted'
  })));
  const edge = { pairKey: a + ':' + b, leftUserId: a, rightUserId: b, edgeWeight: 1, syncKey: id('edge') };
  const filter = JSON.stringify({ ruleKey: rule.ruleKey, baseGroupId: null });
  const parameter = JSON.stringify({ key: sourceKey, textValue: [selected, id('small'), id('inactive')].join(',') });
  await runE2eMongo(ctx, `
    db.events.insertMany(${JSON.stringify(events)});
    db.activityMembers.insertMany(${JSON.stringify(roster)});
    db.userAffinityEdges.insertOne(${JSON.stringify(edge)});
  `);
  async function assign(previous) {
    const started = await http.post(path.replace('/runtime', '/run'), { headers, json: {} });
    assert(started.data.status === 'running', 'Manual room job should start', started.data);
    const deadline = Date.now() + 12000;
    while (Date.now() < deadline) {
      const { data: { runState } } = await http.get(path, { headers });
      if (runState.lastRunAtIso && runState.lastRunAtIso !== previous && runState.currentStatus !== 'running') {
        assert(runState.lastRunStatus === 'completed' && runState.lastRunCount === 2,
          'Only the two eligible profiles should be assigned', runState);
        return runState.lastRunAtIso;
      }
      await delay(100);
    }
    throw new Error('Random room job did not finish');
  }

  try {
    await runE2eMongo(ctx, `
      const applied = db.notificationRuleConfigs.updateOne({... ${filter}, 'parameters.key': {$ne: ${JSON.stringify(sourceKey)}}},
        {$push:{parameters:${parameter}}});
      if (applied.modifiedCount !== 1) throw new Error('Unable to scope the room job');
    `);
    const first = await assign(rule.runState.lastRunAtIso);
    await assign(first);
  } finally {
    await runE2eMongo(ctx, `db.notificationRuleConfigs.updateOne(${filter}, {$pull:{parameters:${parameter}}})`);
  }

  const prefix = 'random-room:' + selected + ':stage:stage:group:1';
  const rooms = await queryE2eMongo(ctx, `db.events.find({sourceId:{$regex:${JSON.stringify('^' + prefix)}}}).toArray()`);
  const room = rooms[0];
  assert(rooms.length === 1 && room.visibility === 'Invitation only' && room.full && room.acceptedMembers === 2 &&
    members.every(uid => room.acceptedMemberUserIds.includes(uid)), 'Repeating the job should preserve one full room');
  const roomId = room.sourceId;
  const messages = '/api/activities/chats/' + encodeURIComponent(roomId) + '/messages';
  const as = userId => ({ headers: { 'X-App-Session-Kind': 'demo', 'X-Demo-User-Id': userId }, params: { userId } });
  for (const excluded of [hidden, waiting]) await http.get(messages, { ...as(excluded), expectedStatus: 404 });
  const stored = await queryE2eMongo(ctx, `(() => {
    const room = ${JSON.stringify(roomId)};
    return [
      db.activityMembers.countDocuments({ownerId:room,status:'accepted'}),
      db.schedulerPlanMarkers.countDocuments({ownerId:room}),
      db.chatMessages.countDocuments({chatId:room}),
      db.notificationOutbox.countDocuments({notificationType:'event-random-groups',entityId:room}),
      db.userNotifications.countDocuments({kind:'event-random-groups',sourceId:room,actionPath:'/game'})
    ];
  })()`);
  assert(stored.join() === '2,1,1,1,2', 'Membership, welcome and notifications must be idempotent', stored);

  async function checkUnread(left, right, edited = false) {
    const rows = await queryE2eMongo(ctx, `db.chats.find({id:${JSON.stringify(roomId)}}).toArray()`);
    assert(rows.length === 2 && members.every((uid, index) => {
      const row = rows.find(c => c.ownerUserId === uid);
      return row?.unread === [left, right][index] && row.memberIds.length === 2 &&
        (!edited || (row.lastMessage === 'Edited' && row.lastSenderId === a));
    }), 'Unexpected owner preview or unread count', rows.map(c => [c.ownerUserId, c.unread, c.lastMessage]));
    for (const [user, unread] of [[a, left], [b, right]]) {
      const { data } = await http.get('/api/auth/me', as(user));
      const counters = data.activities;
      assert(counters.chats === unread && counters.chat.all === unread && counters.chat.event === unread,
        'Event unread counters should agree with the chat', counters);
    }
  }
  await checkUnread(1, 1);
  for (let i = 0; i < 2; i++) {
    const page = await http.get(messages, as(a));
    assert(page.data.items.length === 1 && page.data.items[0].text, 'Expected one welcome message');
  }
  await checkUnread(0, 1);
  const reply = await http.post(messages, { ...as(a), json: { text: 'Hello' } });
  const edit = messages + '/' + reply.data.id + '/edit';
  await http.post(edit, { ...as(b), json: { text: 'other edit' }, expectedStatus: 403 });
  await http.post(edit, { ...as(a), json: { text: 'Edited' } });
  await checkUnread(0, 2, true);
  const page = await http.get(messages, as(b));
  assert(page.data.items.length === 2 && page.data.items.some(m => m.id === reply.data.id && m.text === 'Edited'),
    'Editing should preserve the reply identity without a second delivery');
  await checkUnread(0, 0, true);
}
