#!/usr/bin/env bash
# Run only against an isolated MongoDB. Compare the shipped 1.6.1 profiles
# with the fresh 1.6.2 inputs, then verify both migration retry paths.
set -euo pipefail
root="$(cd "$(dirname "$0")/../../.." && pwd)"
cd "$root"
runner="$root/config/packaging/node_modules/@fssrepository/myscoutee-packaging/runtime/data/run-data-migrations.js"
test -f "$runner"
work="$(mktemp -d)"
trap 'if [[ -n "${mongo:-}" ]]; then docker rm -fv "$mongo" >/dev/null; fi; rm -rf -- "$work"' EXIT
for database in demo_db e2e_db; do
  for collection in users deploymentConfigurations chats assets notificationRuleConfigs events activityMembers; do
    git show "v1.6.1:server/docker/conf/mongodb/$database/$collection.json" >"$work/$database-$collection.json"
  done
done
mongo=$(docker run --network none --rm -d -v "$work:/previous:ro" \
  -v "$root/server/docker/conf/mongodb:/fresh:ro" -v "$root/config/packaging/migrations:/migrations:ro" \
  -v "$runner:/runner.js:ro" -e MYSCOUTEE_MIGRATION_DIRECTORY=/migrations mongo:8.0.4)
for attempt in {1..20}; do
  if docker exec "$mongo" mongosh --quiet --eval 'db.runCommand({ping:1})' >/dev/null 2>&1; then break; fi
  sleep 1
done
for database in demo_db e2e_db; do
  docker exec -i "$mongo" mongosh --quiet "$database" --file /dev/stdin <<'JS'
const check = require('node:assert/strict');
const read = file => EJSON.parse(require('fs').readFileSync(file, 'utf8'));
const database = db.getName();
for (const name of ['users', 'deploymentConfigurations', 'chats', 'assets', 'notificationRuleConfigs', 'events', 'activityMembers']) {
    db.getCollection(name).insertMany(read('/previous/' + database + '-' + name + '.json'));
}
db.chatAccess.createIndex({leftUserId: 1});
db.chats.createIndex({ownerUserId: 1, dateIso: -1}, {name: 'chat_owner_date'});
db.chats.createIndex({ownerUserId: 1, dateIso: -1, id: 1}, {name: 'chat_owner_date_id'});
db.users.insertMany([
    {_id: 'friends', status: 'F', profileStatus: 'friends only', previousProfileStatus: 'public'},
    {_id: 'legacy', status: 'H', workspaceGroupId: 'group'},
    {_id: 'deleted', status: 'D', profileStatus: 'deleted', previousProfileStatus: 'host only'},
    {_id: 'inactive', status: 'I', profileStatus: 'host only'}
]);
db.notificationRuleConfigs.updateOne({ruleKey: 'event-random-groups'}, {$set: {runHistory: [{id: 'previous'}]}});
load('/runner.js');
check.equal(db.deploymentConfigurations.findOne().schemaVersion, '1.6.2');
check.equal(db.deploymentConfigurations.findOne().interfaceModeSwitchEnabled, true);
check.equal(db.schemaMigrations.countDocuments({_id:'1.6.2'}), 1);
const rows = () => db.users.find().sort({_id: 1}).toArray();
const migrated = rows();
const expected = read('/fresh/' + database + '/users.json');
check.equal(migrated.length, expected.length + 4);
const plain = value => JSON.parse(EJSON.stringify(value));
const chatIndexes = db.chats.getIndexes();
check.ok(!chatIndexes.some(index => index.name === 'chat_owner_date'));
check.ok(chatIndexes.some(index => index.name === 'chat_owner_date_id'));
const active = chatIndexes.find(index => index.name === 'chat_active_owner_date_id');
check.deepEqual(plain(active.key), {ownerUserId: 1, dateIso: -1, id: 1});
check.deepEqual(plain(active.partialFilterExpression), {archivedAtIso: null});
check.ok(!db.getCollectionNames().includes('contactChatAccess'));
const access = () => plain(db.chatAccess.find().sort({_id: 1}).toArray());
const seededAccess = plain(read('/fresh/' + database + '/chatAccess.json'));
check.deepEqual(access(), seededAccess.sort((a,b) => a._id < b._id ? -1 : a._id > b._id ? 1 : 0));
const initialAccess = access();
const byId = new Map(migrated.map(user => [String(user._id), user]));
for (const user of expected) check.deepEqual(plain(byId.get(String(user._id))), plain(user));
const off = {enabled: false, newContacts: false, met: false, excludeAfterSecondMeeting: false};
check.deepEqual(plain(byId.get('friends')), {_id: 'friends', status: 'F', profileStatus: 'friends only', previousProfileStatus: 'public', gameSettings: {...off, enabled: true, newContacts: true}});
check.deepEqual(plain(byId.get('legacy')), {_id: 'legacy', status: 'A', workspaceGroupId: 'group', gameSettings: off, profileStatus: 'public'});
check.deepEqual(plain(byId.get('deleted')), {_id: 'deleted', status: 'D', profileStatus: 'deleted', previousProfileStatus: 'public', gameSettings: off});
check.deepEqual(plain(byId.get('inactive')), {_id: 'inactive', status: 'I', profileStatus: 'inactive', gameSettings: off});
const saved = {enabled: true, newContacts: false, met: true, excludeAfterSecondMeeting: true};
db.users.updateOne({_id: 'friends'}, {$set: {gameSettings: saved}});
const jobs = () => db.notificationRuleConfigs.find({ruleKey: {$in: ['event-random-groups', 'event-met-groups']}}).sort({_id: 1}).toArray();
const freshJobs = read('/fresh/' + database + '/notificationRuleConfigs.json');
check.equal(jobs().length, 2);
for (const job of jobs()) {
    const fresh = freshJobs.find(item => item.ruleKey === job.ruleKey);
    for (const key of ['timing', 'parameters', 'scheduleSlots']) check.deepEqual(plain(job[key]), plain(fresh[key]));
    check.ok(Date.parse(job.runState.scheduleStartsAtIso));
    check.deepEqual(plain(job.runHistory), job.ruleKey === 'event-random-groups' ? [{id: 'previous'}] : []);
}
db.notificationRuleConfigs.updateOne({ruleKey: 'event-met-groups'}, {$set: {enabled: false}});
const jobsBefore = plain(jobs());
const beforeRetry = rows();
db.deploymentConfigurations.updateOne({_id: 'deployment-configuration'}, {$set: {interfaceModeSwitchEnabled: false}});
process.env.MYSCOUTEE_MIGRATION_SEED_DIRECTORY = '/migrations/1.6.2/seeds';
load('/migrations/1.6.2/migrate.js');
load('/runner.js');
check.equal(db.deploymentConfigurations.findOne().interfaceModeSwitchEnabled, false);
check.deepEqual(access(), initialAccess);
check.deepEqual(plain(rows()), plain(beforeRetry));
check.deepEqual(plain(jobs()), jobsBefore);
const index = db.events.getIndexes().find(item => item.name === 'event_generated_by_parent');
check.deepEqual(plain(index.key), {parentEventId: 1, eventType: 1, sourceId: 1});
check.deepEqual(plain(index.partialFilterExpression), {generated: true});
// Tied dates, an absent archive field and an explicit null must page together.
const rooms = Array.from({length: 500}, (_, i) => ({
    ownerUserId: 'page-test', id: String(i).padStart(3, '0'), dateIso: '2026-03-01',
    ...(i % 5 === 0 ? {archivedAtIso: '2026-04-01'} : i % 2 ? {archivedAtIso: null} : {})
}));
db.chats.insertMany(rooms);
const filter = {ownerUserId: 'page-test', archivedAtIso: null};
const page = () => db.chats.find(filter).sort({dateIso: -1, id: 1}).skip(380).limit(20);
check.equal(db.chats.countDocuments(filter), 400);
check.deepEqual(plain(page().toArray().map(r => r.id)), plain(rooms.filter(r => !r.archivedAtIso).slice(380).map(r => r.id)));
check.equal(page().explain('executionStats').executionStats.totalDocsExamined, 20);
print(database + ' profiles matched fresh install: ' + expected.length);
JS
done
