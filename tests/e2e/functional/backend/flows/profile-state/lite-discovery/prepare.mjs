import { e2eFixtureId, seedE2eProfiles } from '../../../lib/e2e-fixtures.mjs';
import { runE2eMongo } from '../../../../../mongo-fixture.mjs';

export async function prepare({ ctx }) {
  const id = key => e2eFixtureId(ctx, 'lite-' + key);
  const profiles = { actor: 32, first: 25, second: 28, older: 40, host: 26, private: 26, operator: 26, other: 27 };
  Object.assign(ctx.vars, {
    liteActor: id('actor'), liteSession: id('session'), liteAttempt: id('attempt'),
    litePeers: [id('first'), id('second')], liteLanguage: id('language')
  });
  // A run-specific filter isolates discovery from the other demo profiles.
  await seedE2eProfiles(ctx, Object.entries(profiles).map(([key, age]) => ({
    id: id(key), name: key, age, initials: 'LT', languages: [ctx.vars.liteLanguage],
    birthday: (new Date().getUTCFullYear() - age) + '-01-01',
    profileStatus: key === 'private' ? 'friends only' : 'public'
  })));
  const patches = [
    ['host', { 'gameSettings.enabled': false }], ['operator', { operator: true }],
    ['other', { workspaceGroupId: id('office') }], ['private', { status: 'F' }]
  ].map(([key, fields]) => ({ updateOne: { filter: { userId: id(key) }, update: { $set: fields } } }));
  await runE2eMongo(ctx, 'db.users.bulkWrite(' + JSON.stringify(patches) + ')');
  return {};
}
