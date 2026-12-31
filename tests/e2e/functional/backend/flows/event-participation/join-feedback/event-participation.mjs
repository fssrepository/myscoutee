import { assert, expectArray, expectObject } from '@fssrepository/myscoutee-e2e/shared/assertions.mjs';
import { runE2eMongo } from '../../../../../mongo-fixture.mjs';
import { queryE2eMongo } from '../../../lib/e2e-fixtures.mjs';
import { assertEvent, assertEventList } from '../../../lib/contracts.mjs';

export async function assertResponse({ ctx, result, request }) {
  const event = assertEvent(result.data, 'participation event sync');
  const eventId = event.id;
  assert(event.status === 'A', 'participation event should be active after sync', event);

  const join = await joinEvent(ctx, request, eventId, ctx.vars.e2eSecondUserId);
  assert(join.data?.sourceId === eventId, 'join should return the participation event source id', join.data);
  assert(join.data?.membershipStatus === 'accepted', 'join should accept the participant', join.data);

  const attending = await ctx.http.get('/api/activities/events/attending', {
    headers: actorHeaders(request.headers, ctx.vars.e2eSecondUserId),
    params: {
      userId: ctx.vars.e2eSecondUserId
    },
    expectedStatus: 200
  });
  const attendingEvents = assertEventList(attending.data, ctx, 'participation attending');
  assert(
    attendingEvents.some(item => item && item.id === eventId),
    'joined event should appear in attending list',
    attendingEvents
  );

  await moveEventIntoUnlockedFeedbackWindow(ctx, request, eventId);

  const feedbackDetailResult = await ctx.http.post('/api/feedback/detail', {
    headers: actorHeaders(request.headers, ctx.vars.e2eSecondUserId),
    json: {
      userId: ctx.vars.e2eSecondUserId,
      eventId
    },
    expectedStatus: 200
  });
  const feedbackDetail = expectObject(feedbackDetailResult.data, 'participation feedback detail');
  assert(feedbackDetail.eventId === eventId, 'feedback detail should belong to the participation event', feedbackDetail);
  const feedbackCards = expectArray(feedbackDetail.cards, 'participation feedback cards');
  assert(feedbackCards.length > 0, 'unlocked participation event should expose at least one feedback card', feedbackDetail);

  const submitted = await ctx.http.post('/api/feedback/submit', {
    headers: actorHeaders(request.headers, ctx.vars.e2eSecondUserId),
    json: {
      userId: ctx.vars.e2eSecondUserId,
      feedback: {
        eventId,
        title: feedbackDetail.title,
        submittedAtIso: new Date().toISOString(),
        cards: feedbackCards.map((card, index) => ({
          ...card,
          answerPrimary: index === 0 ? 'excellent' : 'positive',
          answerSecondary: index === 0 ? 'well-organized' : '',
          selectedTraitIds: Array.isArray(card.selectedTraitIds) ? card.selectedTraitIds : []
        }))
      }
    },
    expectedStatus: 200
  });
  const submittedFeedback = expectObject(submitted.data, 'submitted participation feedback');
  assert(submittedFeedback.eventId === eventId, 'submitted feedback should belong to the participation event', submittedFeedback);
  assert(submittedFeedback.submittedAtIso, 'submitted feedback should include a submission timestamp', submittedFeedback);
  const submittedCards = expectArray(submittedFeedback.cards, 'submitted participation feedback cards');
  assert(
    submittedCards.some(card => card?.answerPrimary === 'excellent'),
    'submitted feedback should preserve the primary answer',
    submittedCards
  );

  await assertFeedbackState(ctx, request, eventId, {
    submitted: true,
    removed: false
  });
  await ctx.http.post('/api/feedback/note', {
    headers: actorHeaders(request.headers, ctx.vars.e2eSecondUserId),
    params: { userId: ctx.vars.e2eSecondUserId },
    json: {
      userId: ctx.vars.e2eSecondUserId,
      eventId,
      text: 'E2E organizer note'
    },
    expectedStatus: 200
  });
  await assertFeedbackState(ctx, request, eventId, {
    submitted: true,
    removed: false,
    organizerNote: 'E2E organizer note'
  });
  await ctx.http.post('/api/feedback/remove', {
    headers: actorHeaders(request.headers, ctx.vars.e2eSecondUserId),
    params: { userId: ctx.vars.e2eSecondUserId },
    json: {
      userId: ctx.vars.e2eSecondUserId,
      eventId
    },
    expectedStatus: 200
  });
  await assertFeedbackState(ctx, request, eventId, {
    submitted: true,
    removed: true,
    organizerNote: 'E2E organizer note'
  });
  await ctx.http.post('/api/feedback/restore', {
    headers: actorHeaders(request.headers, ctx.vars.e2eSecondUserId),
    params: { userId: ctx.vars.e2eSecondUserId },
    json: {
      userId: ctx.vars.e2eSecondUserId,
      eventId
    },
    expectedStatus: 200
  });
  await assertFeedbackState(ctx, request, eventId, {
    submitted: true,
    removed: false,
    organizerNote: 'E2E organizer note'
  });
  await verifyEventChatMembership(ctx, request);
  await verifyOrganizerVisibility(ctx, request, eventId);
  await verifyPaymentWebhook(ctx, request);
}

async function verifyOrganizerVisibility(ctx, request, eventId) {
  const { http, vars: { e2eUserId: host, e2eSecondUserId: member, decliningGuest: guest } } = ctx;
  const headers = actorHeaders(request.headers, guest);
  const following = '/api/activities/events/following';
  const follow = expectedStatus => http.post(following, {
    headers, json: { organizerId: host, followed: true }, expectedStatus
  });
  const visibility = async (viewer, expected) => {
    await http.get('/api/activities/events/detail', {
      headers: actorHeaders(request.headers, viewer), params: { userId: viewer, eventId }, expectedStatus: expected
    });
  };
  const block = async (target, action) => http.request('PUT', `/api/navigator/chat-access/${target}`, {
    headers: request.headers, json: { action }, expectedStatus: 200
  });
  const check = async visible => {
    const list = await http.get(following + '/members', { headers, params: { userId: guest }, expectedStatus: 200 });
    assert(list.data.some(row => row.userId === host) === visible, 'Followed members must respect the block');
    const explore = await http.post('/api/activities/events/explore', {
      headers, json: { userId: guest, limit: 10, followedOnly: true }, expectedStatus: 200
    });
    assert((explore.data.total > 0) === visible, 'Explore must filter before returning a total');
    await visibility(guest, visible ? 200 : 404);
  };
  await follow(200);
  await check(true);
  await block(guest, 'block');
  await check(false);
  await follow(404);
  await joinEvent(ctx, request, eventId, guest, 403);
  await block(member, 'block');
  await visibility(member, 200);
  await block(member, 'unblock');
  await block(guest, 'unblock');
  await check(true);
}

function joinEvent(ctx, request, eventId, userId, expectedStatus = 200) {
  return ctx.http.post('/api/activities/events/join', {
    headers: actorHeaders(request.headers, userId),
    json: {
      userId,
      type: 'events',
      sourceId: eventId,
      optionalSubEventIds: [],
      assetSelections: [],
      acceptedPolicyIds: [],
      bookingConfirmed: true
    },
    expectedStatus
  });
}

async function verifyEventChatMembership(ctx, request) {
  const { http, vars: { invitee, e2eSecondUserId: applicant } } = ctx;
  const { headers } = request;
  const id = `${request.body.id}-approval`;
  const published = await http.post(request.path, {
    headers, json: { ...request.body, id, syncKey: id, approvalRequired: true }, expectedStatus: 200
  });
  const owner = { ownerType: 'event', ownerId: assertEvent(published.data, 'approval event').id };
  const checkChat = async (userId, joined, invited = false) => {
    const actor = actorHeaders(headers, userId);
    const access = await http.get('/api/navigator/chat-access', { headers: actor, expectedStatus: 200 });
    assert(access.data.pendingCount === 0 && access.data.records.every(row => row.eventId),
      'Event participation should not create a direct chat request', access.data.records);
    const eventRequests = access.data.records.filter(row => row.eventId === owner.ownerId);
    assert(eventRequests.length === Number(invited) && eventRequests.every(row => row.status === 'pending' && row.message),
      'Only outstanding invitations appear in Requests', eventRequests);
    const page = await http.get('/api/activities/chats/page', {
      headers: actor, params: { userId, contextFilter: 'all', limit: 12 }, expectedStatus: 200
    });
    const rooms = page.data.items.filter(room => room.id === owner.ownerId);
    assert(rooms.length === (joined ? 1 : 0), 'Event room visibility should follow accepted membership', rooms);
    if (joined) {
      assert(rooms[0].canLeave === true, 'An accepted guest can leave from Chats');
      assert(rooms[0].channelType === 'mainEvent' && rooms[0].memberIds.includes(userId),
        'Accepted members should join the event room', rooms[0].memberIds);
    }
  };

  const { decliningGuest } = ctx.vars;
  const requestStatus = async (rightUserId, expected) => {
    const filter = JSON.stringify({ eventId: owner.ownerId, rightUserId });
    const rows = await queryE2eMongo(ctx, `db.chatAccess.find(${filter},{status:1}).toArray()`);
    assert(rows.length === 1 && rows[0].status === expected, 'Expected one stored request with status ' + expected, rows);
  };
  const invitationCount = userId => queryE2eMongo(ctx,
    `db.users.findOne(${JSON.stringify({userId})},{activities:1}).activities.invitations || 0`);
  const invite = () => http.post('/api/activities/events/members/invite', {
    headers, json: { owner, userIds: [invitee, decliningGuest] }, expectedStatus: 200
  });
  const invitation = await invite();
  const duplicate = await invite();
  assert(duplicate.data.invitedUserIds.length === 0, 'Repeating an event invitation must not invite anyone twice');
  for (const userId of [invitee, decliningGuest]) {
    const roster = await queryE2eMongo(ctx, `db.activityMembers.countDocuments(${JSON.stringify({
      ...owner, userId, status: 'pending', requestKind: 'invite'
    })})`);
    await requestStatus(userId, 'pending');
    assert(roster === 1 && await invitationCount(userId) === 1, 'Expected one invitation and one badge per recipient');
  }
  await http.post('/api/activities/events/trash', {
    headers: actorHeaders(headers, decliningGuest),
    json: { userId: decliningGuest, sourceId: owner.ownerId, removeMembershipOnly: true }, expectedStatus: 200
  });
  await requestStatus(decliningGuest, 'rejected');
  await checkChat(decliningGuest, false);
  assert(await invitationCount(decliningGuest) === 0, 'Declining must clear the event invitation count');
  assert(invitation.data.invitedUserIds.includes(invitee), 'The host should invite the guest', invitation.data.rejections);
  const pending = await joinEvent(ctx, request, owner.ownerId, applicant);
  assert(pending.data.membershipStatus === 'pending', 'An applicant should wait for approval', pending.data);
  await checkChat(invitee, false, true);
  await checkChat(applicant, false);
  const accepted = await joinEvent(ctx, request, owner.ownerId, invitee);
  assert(accepted.data.membershipStatus === 'accepted', 'The host invitation should permit joining', accepted.data);
  await requestStatus(invitee, 'approved');
  await checkChat(invitee, true);
  assert(await invitationCount(invitee) === 0, 'Joining must clear the event invitation count');
  await checkChat(applicant, false);
  await http.post('/api/activities/events/members/action', {
    headers, json: { owner, action: 'accept', targetUserId: applicant }, expectedStatus: 200
  });
  await checkChat(applicant, true);
  await checkChat(invitee, true);
  const history = await http.get(`/api/activities/chats/${owner.ownerId}/messages`, {
    headers: actorHeaders(headers, invitee), params: { userId: invitee }, expectedStatus: 200
  });
  const texts = history.data.items.map(item => item.text);
  for (const name of ['E2E Participation Invitee', 'E2E Participation Member']) {
    assert(texts.includes(`${name} joined the event.`), 'Both join paths should identify the participant', texts);
  }

  const memberAction = action => http.post('/api/activities/events/members/action', {
    headers, json: { owner, action, targetUserId: applicant }, expectedStatus: 200
  });
  const filter = JSON.stringify({ id: owner.ownerId, ownerUserId: applicant });
  const stored = () => queryE2eMongo(ctx, `db.chats.findOne(${filter})`);
  const unrelatedRoom = () => queryE2eMongo(ctx, `db.chats.findOne(${JSON.stringify({
    id: request.body.id, ownerUserId: applicant
  })})`);
  const separateRoom = await unrelatedRoom();
  assert(separateRoom?.memberIds.includes(applicant), 'The applicant should already belong to a separate event');
  const original = await stored();
  await verifyChildDepartures(ctx, headers, owner.ownerId, applicant, invitee);
  assert(JSON.stringify(await stored()) === JSON.stringify(original), 'Leaving a child room must preserve the main room');
  await memberAction('disqualify');
  await checkChat(applicant, false);
  const archived = await stored();
  assert(archived?.archivedAtIso && archived.unread === 0 && archived.lastMessage === original.lastMessage,
    'Disqualification should archive the last visible preview and clear unread counts', archived);
  const messages = `/api/activities/chats/${owner.ownerId}/messages`;
  const send = (userId, text, expectedStatus) => http.post(messages, {
    headers: actorHeaders(headers, userId), params: { userId }, json: { text, attachments: [] }, expectedStatus
  });
  await send(applicant, 'Denied while absent', 403);
  await send(invitee, 'Sent during absence', 200);
  assert(JSON.stringify(await stored()) === JSON.stringify(archived), 'New messages must leave the archive unchanged');
  await memberAction('reinstate');
  await checkChat(applicant, true);
  const restored = await stored();
  assert(!restored.archivedAtIso && restored._id === original._id, 'Reinstatement should reuse the original chat row', restored);
  const full = await http.get(messages, {
    headers: actorHeaders(headers, applicant), params: { userId: applicant }, expectedStatus: 200
  });
  assert(full.data.items.some(row => row.text === 'Sent during absence'), 'Reinstated users should see the full history');
  await memberAction('remove');
  await checkChat(applicant, false);
  const removed = await stored();
  assert(removed?.archivedAtIso && removed.unread === 0, 'Removal should keep a personal archive');
  await http.post('/api/activities/events/members/invite', {
    headers, json: { owner, userIds: [applicant] }, expectedStatus: 200
  });
  await checkChat(applicant, false, true);
  await requestStatus(applicant, 'pending');
  assert(JSON.stringify(await stored()) === JSON.stringify(removed), 'Pending invitation must leave the archive unchanged');
  await joinEvent(ctx, request, owner.ownerId, applicant);
  await checkChat(applicant, true);

  const tournament = `random-room:${owner.ownerId}:stage:team`;
  const members = [applicant, invitee];
  const roster = members.map(userId => ({
    ownerType: 'event', ownerId: tournament, userId, syncKey: tournament + userId, status: 'accepted', role: 'Member'
  }));
  const rooms = members.map(ownerUserId => ({
    _id: ownerUserId + ':' + tournament, id: tournament, channelType: 'mainEvent', ownerId: tournament,
    eventId: tournament, ownerUserId, memberIds: members, unread: 0, revision: 1, title: 'Tournament'
  }));
  await runE2eMongo(ctx, `
    db.events.insertOne(${JSON.stringify({
      sourceId: tournament, parentEventId: owner.ownerId, generated: true, eventType: 'tournament-room',
      ownerUserId: null, syncKey: 'scheduler:random-room:' + tournament, creatorUserId: invitee, status: 'A', title: 'Tournament'
    })});
    db.activityMembers.insertMany(${JSON.stringify(roster)});
    db.chats.insertMany(${JSON.stringify(rooms)});
  `);
  const leave = () => http.post('/api/activities/events/trash', {
    headers: actorHeaders(headers, applicant),
    json: { userId: applicant, sourceId: owner.ownerId, removeMembershipOnly: true }, expectedStatus: 200
  });
  const linked = await seedChildRooms(ctx, owner.ownerId, applicant, invitee, 'linked');
  const linkedCopies = () => queryE2eMongo(ctx,
    `db.chats.find(${JSON.stringify({ ownerUserId: applicant, id: { $in: linked.map(room => room.id) } })}).sort({id:1}).toArray()`);
  const left = await leave();
  const totals = await queryE2eMongo(ctx, `db.users.findOne(${JSON.stringify({userId: applicant})}, {activities:1}).activities`);
  assert(left.data.chats === (totals.chats ?? 0) && left.data.chatCounters.event === (totals.chat?.event ?? 0),
    'Leaving should return the updated chat counters in the event response');
  const departed = await stored();
  assert(departed?.archivedAtIso && departed.unread === 0, 'Voluntary departure should archive the member row');
  const child = await queryE2eMongo(ctx, `db.chats.find({id:${JSON.stringify(tournament)}}).toArray()`);
  const guestRoom = child.find(row => row.ownerUserId === applicant);
  const peerRoom = child.find(row => row.ownerUserId === invitee);
  assert(guestRoom?.archivedAtIso && !peerRoom?.archivedAtIso && peerRoom?.memberIds.includes(invitee)
    && !peerRoom.memberIds.includes(applicant), 'Parent departure should archive only the departing tournament member');
  const retried = await leave();
  assert(retried.data.chats === left.data.chats && retried.data.chatCounters.event === left.data.chatCounters.event,
    'Repeating leave should return the same chat counters');
  await checkChat(applicant, false);
  await checkChat(invitee, true);
  assert(JSON.stringify(await stored()) === JSON.stringify(departed), 'A repeated leave must preserve the snapshot');
  const remaining = await http.get(messages, {
    headers: actorHeaders(headers, invitee), params: { userId: invitee }, expectedStatus: 200
  });
  assert(remaining.data.items.filter(row => row.text === 'E2E Participation Member left the event.').length === 1,
    'Only the first departure should produce a notice');
  const frozen = await linkedCopies();
  assert(frozen.length === 2 && frozen.every(row => row.archivedAtIso && row.revision === 2),
    'Leaving the event should archive each linked room once', frozen);
  const restore = () => http.post('/api/activities/events/restore', {
    headers: actorHeaders(headers, applicant),
    json: { userId: applicant, type: 'events', sourceId: owner.ownerId }, expectedStatus: 200
  });
  const capacity = n => runE2eMongo(ctx,
    `db.events.updateMany(${JSON.stringify({ sourceId: owner.ownerId })}, {$set:{capacityTotal:${n}}})`);
  await capacity(1);
  assert(!(await restore()).data.changed, 'A full event should refuse restoration');
  assert(JSON.stringify(await linkedCopies()) === JSON.stringify(frozen) &&
    JSON.stringify(await stored()) === JSON.stringify(departed), 'A failed return must leave all snapshots unchanged');
  await capacity(request.body.capacityTotal || 10);
  assert((await restore()).data.changed, 'Expected the original memberships to be restored');
  await checkChat(applicant, true);
  const returned = await linkedCopies();
  assert(returned.length === 2 && returned.every((row, i) => row._id === frozen[i]._id &&
    !row.archivedAtIso && row.memberIds.includes(applicant) && row.memberIds.includes(invitee)),
    'Returning should reactivate only accepted child memberships', returned);
  const separate = await queryE2eMongo(ctx, `db.chats.find(${JSON.stringify({
    ownerUserId: applicant, eventId: owner.ownerId, subEventId: 'stage'
  })}).toArray()`);
  assert(separate.length === 2 && separate.every(row => row.archivedAtIso),
    'Rooms left separately must remain archived');
  assert(JSON.stringify(await unrelatedRoom()) === JSON.stringify(separateRoom),
    'Event admin decisions must leave the other event room untouched');
  const eventRoster = () => queryE2eMongo(ctx,
    `db.activityMembers.find(${JSON.stringify(owner)}).sort({_id:1}).toArray()`);
  const originalRoster = await eventRoster();
  for (const action of ['block', 'unblock']) {
    await http.request('PUT', `/api/navigator/chat-access/${invitee}`, {
      headers: actorHeaders(headers, applicant), json: { action }, expectedStatus: 200
    });
    assert(JSON.stringify(await eventRoster()) === JSON.stringify(originalRoster),
      'A personal block must preserve event membership for every participant');
    assert(JSON.stringify(await linkedCopies()) === JSON.stringify(returned),
      'A personal block must leave existing child rooms intact');
  }
}

async function moveEventIntoUnlockedFeedbackWindow(ctx, request, eventId) {
  const actionBody = {
    userId: request.body.creatorUserId,
    type: 'hosting',
    sourceId: eventId
  };
  await ctx.http.post('/api/activities/events/unpublish', {
    headers: request.headers,
    json: actionBody,
    expectedStatus: 200
  });

  const now = Date.now();
  const startAtIso = new Date(now - 4 * 60 * 60 * 1000).toISOString();
  const endAtIso = new Date(now - 3 * 60 * 60 * 1000).toISOString();
  const updated = await ctx.http.post('/api/activities/events/sync', {
    headers: request.headers,
    json: {
      ...request.body,
      status: 'DR',
      startAtIso,
      endAtIso,
      timeframe: 'Finished earlier today'
    },
    expectedStatus: 200
  });
  const unlockedDraft = assertEvent(updated.data, 'participation feedback unlocked draft');
  assert(unlockedDraft.id === eventId, 'feedback window update should preserve the event id', unlockedDraft);
  assert(unlockedDraft.status === 'DR', 'feedback window update should keep the event as a draft', unlockedDraft);
  assert(
    Math.abs(Date.parse(unlockedDraft.startAtIso) - Date.parse(startAtIso)) < 1000,
    'feedback window update should move the event start into the past',
    { expected: startAtIso, actual: unlockedDraft.startAtIso }
  );

  await ctx.http.post('/api/activities/events/publish', {
    headers: request.headers,
    json: actionBody,
    expectedStatus: 200
  });
}

async function assertFeedbackState(ctx, request, eventId, expected) {
  const feedback = await ctx.http.get('/api/feedback', {
    headers: actorHeaders(request.headers, ctx.vars.e2eSecondUserId),
    params: {
      userId: ctx.vars.e2eSecondUserId
    },
    expectedStatus: 200
  });
  const states = expectArray(feedback.data, 'participation feedback states');
  const state = states.find(item => item && item.eventId === eventId);
  assert(state, 'feedback state should exist for joined event', states);
  if (expected.submitted) {
    assert(state.submittedAtIso, 'feedback state should have submittedAtIso', state);
  }
  assert(state.removed === expected.removed, 'feedback removed state should match', state);
  if (expected.organizerNote !== undefined) {
    assert(state.organizerNote === expected.organizerNote, 'feedback organizer note should match', state);
  }
}

function actorHeaders(headers, userId) {
  return {
    ...headers,
    'X-Demo-User-Id': userId
  };
}

async function seedChildRooms(ctx, eventId, actor, peer, subEventId, pending = false) {
  const members = pending ? [peer] : [actor, peer];
  const rooms = [];
  for (const [ownerType, channelType] of [['group', 'groupSubEvent'], ['subEvent', 'optionalSubEvent']]) {
    const ownerId = ownerType === 'group' ? `${eventId}:${subEventId}:stage:group:1` : `${eventId}:${subEventId}`;
    const owner = { ownerType, ownerId };
    const id = 'chat-' + ownerId;
    const dateIso = new Date().toISOString();
    const roster = members.map(userId => ({ ...owner, userId, syncKey: id + userId, status: 'accepted', role: pending ? 'Admin' : 'Member' }));
    if (pending) roster.push({ ...owner, userId: actor, syncKey: id + actor, status: 'pending', role: 'Member',
      requestKind: 'invite', pendingSource: 'admin', invitedByUserId: peer });
    const rows = members.map(ownerUserId => ({
      id, ownerId, channelType, ownerUserId, memberIds: members, eventId, subEventId, dateIso,
      _id: ownerUserId + ':' + id, revision: 1, unread: 0, title: ownerType
    }));
    await runE2eMongo(ctx, `
      db.activityMembers.insertMany(${JSON.stringify(roster)});
      db.chats.insertMany(${JSON.stringify(rows)});
    `);
    rooms.push({ ownerType, owner, id, subEventId });
  }
  return rooms;
}

async function verifyChildDepartures(ctx, headers, eventId, actor, peer) {
  const actorHeader = actorHeaders(headers, actor);
  for (const { ownerType, owner, id, subEventId } of await seedChildRooms(ctx, eventId, actor, peer, 'stage', true)) {
    const accept = () => ctx.http.post('/api/activities/events/members/action', {
      headers: actorHeader, json: { owner, eventId, subEventId, targetUserId: actor, action: 'accept' }, expectedStatus: 200
    });
    const roomRows = () => queryE2eMongo(ctx, `db.chats.find({id:${JSON.stringify(id)}}).toArray()`);
    assert((await roomRows()).every(row => !row.memberIds.includes(actor)), 'Pending member should have no room access');
    await accept();
    await accept();
    const joined = await roomRows();
    assert(joined.length === 2 && joined.every(row => row.memberIds.length === 2 && row.memberIds.includes(actor)),
      'Accept must grant room membership once', joined);
    const page = await ctx.http.get('/api/activities/chats/page', {
      headers: actorHeader, params: { userId: actor, contextFilter: 'all', limit: 12 }, expectedStatus: 200
    });
    assert(page.data.items.some(row => row.id === id && row.canLeave), 'Member should be able to leave ' + ownerType);
    const leave = () => ctx.http.post('/api/activities/events/members/action', {
      headers: actorHeader, json: { owner, eventId, subEventId, targetUserId: actor, action: 'remove' }, expectedStatus: 200
    });
    const first = await leave();
    const next = await leave();
    assert(first.data.counterOverrides.chats === next.data.counterOverrides.chats, 'Leave retry changed chat count');
    const stored = await queryE2eMongo(ctx, `db.chats.find({id:${JSON.stringify(id)}}).toArray()`);
    const departed = stored.find(row => row.ownerUserId === actor);
    const remaining = stored.find(row => row.ownerUserId === peer);
    assert(departed.archivedAtIso && departed.revision === 2, 'Expected one archived ' + ownerType + ' row');
    assert(!remaining.archivedAtIso && remaining.memberIds.length === 1 && remaining.memberIds[0] === peer,
      'The other participant should retain the room');
  }
}

async function verifyPaymentWebhook(ctx, request) {
  const { http, vars: { demoAdminUserId } } = ctx;
  const access = await http.post('/api/admin/payment-simulator/configuration-access', {
    headers: actorHeaders(request.headers, demoAdminUserId), json: {}, expectedStatus: 200
  });
  const session = await fetch(new URL(new URL(access.data.url).pathname, http.baseUrl), { redirect: 'manual' });
  assert(session.status === 303, 'Expected a simulator configuration session', session.status);
  const headers = { Cookie: session.headers.get('set-cookie').split(';')[0] };
  const { data: current } = await http.get('/configuration-session', { headers, expectedStatus: 200 });
  const configure = ({ provider, requires3ds, requiresHold }) => http.request('PUT', '/configuration-session', {
    headers, json: { provider, requires3ds, requiresHold }, expectedStatus: 200
  });
  try {
    const supportsHold = Object.hasOwn(current, 'requiresHold');
    await configure({ provider: 'barion', requiresHold: supportsHold ? true : undefined });
    await registerCard(ctx, request, 'barion', supportsHold);
    await configure({ provider: 'stripe', requires3ds: true });
    const paymentMethodId = await registerCard(ctx, request, 'stripe');
    await verifyPaidRoom(ctx, request, paymentMethodId);
  } finally {
    await configure(current);
  }
}

async function registerCard(ctx, request, provider, expectHold = false) {
  const { http, vars: { e2eSecondUserId: userId } } = ctx;
  const headers = actorHeaders(request.headers, userId);
  const path = '/api/payment-methods';
  const list = async () => (await http.get(path, { headers, params: { userId } })).data;
  const initial = await list();
  assert(initial.canAdd && initial.currentProvider === provider, 'Expected the active simulator provider');
  const begin = (selected, expectedStatus = 200) => http.post(path + '/registrations', {
    headers, json: { provider: selected }, expectedStatus
  });
  const stale = await begin(provider === 'stripe' ? 'barion' : 'stripe', 400);
  assert(stale.data.currentProvider === provider, 'Provider changes must be reported before registration');

  const cancelled = await begin(provider);
  const cancelPath = path + '/registrations/' + cancelled.data.id;
  await http.delete(cancelPath, { headers: request.headers, expectedStatus: 404 });
  await http.delete(cancelPath, { headers, expectedStatus: 400 });
  const cancel = '/public/payment-method-registrations/' + cancelled.data.id + '/cancel';
  const cancelToken = new URL(cancelled.data.paymentUrl).searchParams.get('token');
  await http.post(cancel, { params: { token: cancelToken }, json: {} });
  const cancelledByOwner = await http.get(cancelPath, { headers });
  assert(cancelledByOwner.data.status === 'cancelled' && !cancelledByOwner.data.paymentMethod,
    'Cancelling in the simulator must close registration without saving a card');
  const pending = (await begin(provider)).data;
  const statusPath = path + '/registrations/' + pending.id;
  assert(pending.status === 'pending' && pending.paymentUrl, 'Registration should return a hosted URL');
  if (expectHold) assert(pending.verificationHold?.amount > 0, 'Missing hold disclosure');
  await begin(provider, 409);
  await http.get(statusPath, { headers: request.headers, expectedStatus: 404 });
  const open = await list();
  assert(!open.canAdd && open.pendingRegistration?.id === pending.id, 'Only one registration may be open');

  const params = { token: new URL(pending.paymentUrl).searchParams.get('token') };
  const simulator = '/public/payment-method-registrations/' + pending.id;
  const card = (await http.post(simulator + '/generate-test-card', { params, json: {} })).data;
  const submitted = await http.post(simulator + '/complete', { params, json: card });
  if (provider === 'stripe') {
    assert(submitted.data.awaiting3ds && (await list()).total === initial.total,
      'Awaiting authorization must not make a card usable');
    const approval = new URL('/test/payment-method-registrations/' + pending.id + '/approve', http.baseUrl);
    approval.searchParams.set('token', params.token);
    const approved = await fetch(approval, { method: 'POST', redirect: 'manual' });
    assert(approved.status === 303, 'Expected a redirect after simulator approval');
  }
  await http.post(simulator + '/complete', { params, json: card, expectedStatus: 409 });
  let id;
  for (let i = 0; i < 2; i++) {
    const { data } = await http.get(statusPath, { headers });
    const method = data.paymentMethod;
    assert(data.status === 'completed' && !data.paymentUrl && method?.id && (!id || id === method.id),
      'Polling after callback must return the same completed registration');
    assert(method.last4 === card.cardNumber.slice(-4) && !method.providerCustomerRef && !method.providerPaymentMethodRef,
      'Only masked payment details should be exposed');
    id = method.id;
  }
  const saved = await list();
  assert(saved.total === initial.total + 1 && saved.items.filter(item => item.id === id).length === 1,
    'A replayed registration must save just one card');
  await http.delete(path + '/' + id, { headers: request.headers, expectedStatus: 404 });
  return id;
}

async function verifyPaidRoom(ctx, request, paymentMethodId) {
  const { http, vars: { e2eSecondUserId: userId } } = ctx;
  const id = `${request.body.id}-paid`;
  const pricing = { enabled: true, mode: 'fixed', currency: 'USD', basePrice: 25, chargeType: 'per_attendee' };
  const published = await http.post(request.path, {
    headers: request.headers, json: { ...request.body, id, syncKey: id, pricing, approvalRequired: false }, expectedStatus: 200
  });
  const sourceId = assertEvent(published.data, 'paid event').id;
  const headers = actorHeaders(request.headers, userId);
  const payment = await http.post('/api/activities/events/checkout/pay', {
    headers, params: { provider: 'stripe' }, expectedStatus: 200,
    json: { sourceId, checkoutRequest: { paymentMethodId, userId, sourceId, currency: 'USD',
      basketItems: [{ kind: 'event', id: sourceId, sourceId, label: request.body.title, amount: 25, currency: 'USD', quantity: 1 }] } }
  });
  assert(payment.data?.membershipStatus === 'payment_pending', 'Expected a pending simulator payment', payment.data?.membershipStatus);
  const rooms = async () => {
    const page = await http.get('/api/activities/chats/page', {
      headers, params: { userId, contextFilter: 'all', limit: 20 }, expectedStatus: 200
    });
    return page.data.items.filter(room => room.id === sourceId);
  };
  assert((await rooms()).length === 0, 'Pending payment must not grant access');
  const checkout = new URL(payment.data.paymentUrl);
  const session = checkout.pathname.split('/').at(-1);
  const paid = await http.post(`/test/bank-auth/${session}/approve`, {
    headers: { Accept: 'application/json' }, params: { token: checkout.searchParams.get('token') }, expectedStatus: 200
  });
  assert(paid.data.payment_intent.status === 'succeeded', 'Simulator failed to capture');
  assert((await rooms()).length === 1, 'The payment webhook must grant access to exactly one room');
  const replay = await http.post(`/test/events/${paid.data.event_ids.at(-1)}/replay`, {
    headers: { 'X-Test-Audit-Token': 'myscoutee-payment-audit-e2e' }, expectedStatus: 200
  });
  assert(replay.data.delivery.last_status_code === 200 && (await rooms()).length === 1,
    'Redelivering the captured payment must not duplicate the room');
}
