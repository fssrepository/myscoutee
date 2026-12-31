import { e2eFixtureId, seedE2eProfiles } from '../../../lib/e2e-fixtures.mjs';

export async function prepare({ ctx }) {
  const cases = [];
  for (const kind of ['demo', 'authenticated']) {
    for (const route of ['profile', 'profile-ext']) {
      cases.push({ kind, route, id: e2eFixtureId(ctx, `birthday-${kind}-${route}`) });
    }
  }
  ctx.vars.birthdayCases = cases;
  ctx.vars.birthdayUser = cases[0].id;
  await seedE2eProfiles(ctx, cases.map(({ id }) => ({
    id, name: 'Original', initials: 'OR', age: 31,
    birthday: `${new Date().getUTCFullYear() - 31}-01-01`
  })));
  return {};
}
