import { assert } from '@fssrepository/myscoutee-e2e/shared/assertions.mjs';
import { queryE2eMongo } from '../../../lib/e2e-fixtures.mjs';

export async function assertResponse({ ctx, request, result }) {
  const { http, vars: { liteActor: id, litePeers, liteLanguage } } = ctx;
  const { headers, path, body } = request;
  const me = '/api/auth/me';
  const retry = await http.post(path, { headers, json: body });
  for (const [response, existing] of [[result, false], [retry, true]]) {
    assert(response.data.accepted && response.data.existingSession === existing && response.data.activeSessionCount === 1,
      'Retry should use the existing demo session');
  }
  await http.post(path, { headers: { ...headers, 'X-Demo-User-Id': '' }, json: body, expectedStatus: 401 });
  await http.post(path, { headers, json: {}, expectedStatus: 400 });
  await http.post(path, { headers: { ...headers, 'X-Demo-User-Id': litePeers[0] }, json: body, expectedStatus: 409 });
  const count = await queryE2eMongo(ctx, 'db.userNotifications.countDocuments(' + JSON.stringify({ recipientUserId: id }) + ')');
  assert(count === 0, 'Replaying a single login must not generate a second-session alert');

  async function profile(mode, visibility, settings) {
    const { data } = await http.get(me, { headers });
    assert(data.id === id && data.name === 'actor' && data.interfaceMode === mode && data.profileStatus === visibility,
      'Unexpected saved profile', [data.name, data.interfaceMode, data.profileStatus]);
    if (settings) {
      assert(Object.entries(settings).every(([key, value]) => data.gameSettings?.[key] === value),
        'Editing the profile must preserve the saved discovery settings', data.gameSettings);
    }
  }
  await profile('lite', 'public');
  const patch = (json, expectedStatus) => http.request('PATCH', me + '/profile', { headers, json, expectedStatus });
  await patch({ id, interfaceMode: 'other' }, 400);
  await patch({ id: litePeers[0], interfaceMode: 'advanced' }, 403);
  await patch({ id, interfaceMode: 'advanced', name: 'ignored', profileStatus: 'inactive' }, 200);
  await profile('advanced', 'public');
  await patch({ id, interfaceMode: 'lite' }, 200);
  await profile('lite', 'public');
  const preferences = json => http.post(me + '/filter-preferences', { headers, json });
  await preferences({ userId: litePeers[0], filterPreferences: { ageMin: 25, ageMax: 28, languages: [liteLanguage] } });
  const cards = async json => (await http.post('/api/game-cards/query', { headers, json })).data;
  const first = await cards({ mode: 'single', pageSize: 1 });
  assert(first.filterCount === 2 && first.cardUserIds.length === 1 && first.nextCursor,
    'Only the two eligible profiles should match', [first.filterCount, first.cardUserIds]);
  const next = await cards({ pageSize: 1, cursor: first.nextCursor, excludedCardUserIds: first.cardUserIds });
  const ids = first.cardUserIds.concat(next.cardUserIds);
  assert(!next.nextCursor && ids.length === 2 && litePeers.every(peer => ids.includes(peer)), 'Invalid discovery pages', ids);

  for (const [enabled, newContacts] of [[false, false], [true, false], [true, true]]) {
    const gameSettings = { enabled, newContacts, met: enabled, excludeAfterSecondMeeting: true };
    await preferences({ userId: id, gameSettings });
    for (const profileStatus of ['friends only', 'inactive', 'public']) {
      await http.post(me + '/profile', { headers, json: { id, name: 'actor', birthday: '1994-01-01', profileStatus } });
      await profile('lite', profileStatus, gameSettings);
      const page = await cards({});
      const expected = profileStatus === 'public' && enabled && newContacts ? 2 : 0;
      assert(page.filterCount === expected && page.cardUserIds.length === expected &&
        page.cardUserIds.every(peer => litePeers.includes(peer)), 'Visibility and contact settings must both allow discovery',
        { profileStatus, gameSettings, expected, actual: page.filterCount });
    }
  }
  await http.post(me + '/logout', { headers, json: {} });
  await http.get(me, { headers, expectedStatus: 401 });
}
