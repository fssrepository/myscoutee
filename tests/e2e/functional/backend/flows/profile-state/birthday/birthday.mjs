import { assert } from '@fssrepository/myscoutee-e2e/shared/assertions.mjs';
import { queryE2eMongo } from '../../../lib/e2e-fixtures.mjs';

export async function assertResponse({ ctx, result }) {
  assert(result.data.id === ctx.vars.birthdayUser, 'The fixture should load its own profile');
  const { http } = ctx;
  const profiles = ctx.vars.birthdayCases;
  const owners = JSON.stringify({ userId: { $in: profiles.map(row => row.id) } });
  const state = () => queryE2eMongo(ctx, `({
    profiles: db.users.find(${owners}, {_id:0,userId:1,name:1,birthday:1,profileStatus:1,age:1}).sort({userId:1}).toArray(),
    experiences: db.userExperienceProfiles.countDocuments(${owners})
  })`);
  const before = await state();
  const options = ({ kind, id }) => ({
    headers: kind === 'demo'
      ? { 'X-App-Session-Kind': kind, 'X-Demo-User-Id': id }
      : { 'X-App-Session-Kind': kind },
    params: { userId: id }
  });
  const save = (actor, fields, expectedStatus) => {
    const profile = { id: actor.id, name: 'Edited', initials: 'ED', gender: 'woman', profileStatus: 'friends only', ...fields };
    const json = actor.route === 'profile-ext'
      ? { birthday: '1990-01-01', profile, experienceEntries: [] }
      : profile;
    return http.post(`/api/auth/me/${actor.route}`, { ...options(actor), json, expectedStatus });
  };

  for (const actor of profiles) {
    for (const fields of [
      { birthday: '1990-01-01', profileStatus: 'host only' },
      { birthday: '1990-01-01', previousProfileStatus: 'host only' },
      { age: 50 }, { birthday: null }, { birthday: 20000101 }, { birthday: '' },
      { birthday: '2001-02-29' }, { birthday: '2000-01-01T00:00:00Z' },
      { birthday: '2999-01-01' }, { birthday: '2020-01-01', age: 99, admin: true, operator: true }
    ]) await save(actor, fields, 400);
  }
  const rejected = await state();
  assert(before.profiles.length === profiles.length && before.experiences === 0 &&
    JSON.stringify(rejected) === JSON.stringify(before),
    'Rejected writes must leave the stored profiles and experience rows untouched', rejected);

  for (const age of [28, 29]) {
    const birthday = `${new Date().getUTCFullYear() - age}-01-01`;
    for (const actor of profiles) {
      const fields = age === 28 ? { birthday, age: 7 } : { birthday };
      const saved = await save(actor, fields, 200);
      const basic = await http.get('/api/auth/me', options(actor));
      const detail = await http.get('/api/auth/me/profile-ext', options(actor));
      for (const row of [saved.data, basic.data, detail.data.profileExt?.profile]) {
        assert(row?.id === actor.id && row.birthday === birthday && row.age === age && row.profileStatus === 'friends only',
          `${actor.kind} ${actor.route} must retain the birthday, derived age and visibility on reload`);
      }
    }
    const stored = await state();
    assert(stored.profiles.length === profiles.length &&
      stored.profiles.every(row => row.birthday === birthday && row.age === age),
      'Both writes must persist age derived from the supplied birthday', stored.profiles);
  }
}
