{
// Update only the original server captions. Retain operator translations.
const directory = process.env.MYSCOUTEE_MIGRATION_SEED_DIRECTORY;
const updates = JSON.parse(require('fs').readFileSync(directory + '/server-i18n-updates.json', 'utf8'));
for (const {key, lang, previous, value} of updates) {
    db.i18n_messages.updateOne({key, lang, value: previous}, {$set: {value}});
}
}

{
// Only move or retire fields that still match the original guide.
const directory = process.env.MYSCOUTEE_MIGRATION_SEED_DIRECTORY;
const fields = JSON.parse(require('fs').readFileSync(directory + '/guide-fields.json', 'utf8'));
db.helpCenterGuideFields.bulkWrite(fields.map(({previous, next}) => {
    if (!next) return {deleteOne: {filter: previous}};
    if (previous) return {updateOne: {filter: previous, update: {$set: {order: next.order}}}};
    return {updateOne: {filter: {screenKey: next.screenKey, id: next.id}, update: {$setOnInsert: next}, upsert: true}};
}));
}

{
// Keep previous revisions as history. Only supersede the unchanged system guide
// for this workspace, screen and language. Insert before deactivating for retries.
const fs = require('fs');
const crypto = require('crypto');
const directory = process.env.MYSCOUTEE_MIGRATION_SEED_DIRECTORY;
const read = name => JSON.parse(fs.readFileSync(directory + '/' + name + '.json', 'utf8'));
const ordered = (_, value) => value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(Object.keys(value).sort().map(key => [key, value[key]])) : value;
const digest = value => crypto.createHash('sha256').update(JSON.stringify(value, ordered)).digest('hex');
const guides = db.helpCenterRevisions;
for (const {previousId, previousSha256, revisions} of read('guide-revisions')) {
    const previous = guides.findOne({_id: previousId, active: true});
    if (!previous || digest(previous) !== previousSha256) continue;
    const {baseGroupId = null, documentType, contextKey, lang} = previous;
    const scope = {baseGroupId, documentType, contextKey, lang};
    const ids = revisions.map(row => row._id);
    if (guides.findOne({...scope, active: true, _id: {$nin: [previousId, ...ids]}})) continue;
    const existing = guides.find({_id: {$in: ids}}).toArray();
    if (existing.some(row => digest(row) !== digest(revisions.find(next => next._id === row._id)))) continue;
    for (const row of revisions) {
        guides.updateOne({_id: row._id}, {$setOnInsert: row}, {upsert: true});
    }
    if (!guides.updateOne(previous, {$set: {active: false}}).matchedCount) {
        throw new Error('Guide changed during migration: ' + previousId);
    }
}
db.i18n_messages.bulkWrite(read('retired-messages').map(filter => ({deleteOne: {filter}})));
}

{
const names = db.getCollectionNames();
if (names.includes('contactChatAccess')) {
    if (names.includes('chatAccess') && db.chatAccess.findOne()) {
        if (db.contactChatAccess.findOne()) throw new Error('Both chat access collections contain data. Check the upgrade before continuing.');
        db.contactChatAccess.drop();
    } else {
        db.contactChatAccess.renameCollection('chatAccess', names.includes('chatAccess'));
    }
}
db.chatAccess.createIndex({leftUserId: 1});
db.chatAccess.createIndex({rightUserId: 1});
// Match the active chat list, including rooms created before archivedAtIso existed.
db.chats.createIndex({ownerUserId: 1, dateIso: -1, id: 1},
    {name: 'chat_active_owner_date_id', partialFilterExpression: {archivedAtIso: null}});
// The full owner/date/id index already covers the shorter owner/date prefix.
if (db.chats.getIndexes().some(index => index.name === 'chat_owner_date')) {
    db.chats.dropIndex('chat_owner_date');
}
db.chatAccess.createIndex({eventId: 1, status: 1}, {name: 'chat_event_status', partialFilterExpression: {eventId: {$exists: true}}});
const invites = db.activityMembers.find({
    ownerType: 'event', status: 'pending',
    $or: [{pendingSource: 'admin'}, {requestKind: {$in: ['invite', 'waitlist-invite']}}]
}, {ownerId: 1, userId: 1, invitedByUserId: 1, actionAtIso: 1});
for (const member of invites) {
    const eventId = member.ownerId;
    const event = db.events.findOne({sourceId: eventId, status: 'A', generated: {$ne: true}, cancelledAtIso: {$in: [null, '']}},
        {creatorUserId: 1, title: 1, endAtIso: 1});
    if (!event || !eventId || !member.userId) continue;
    const actor = member.invitedByUserId || event.creatorUserId;
    if (!actor || actor === member.userId) continue;
    db.chatAccess.updateOne({_id: 'event:' + eventId.length + ':' + eventId + member.userId}, {$setOnInsert: {
        eventId, leftUserId: actor, rightUserId: member.userId, requestedBy: actor,
        requestedAtIso: member.actionAtIso, expiresAtIso: event.endAtIso, message: event.title,
        status: 'pending', decidedAtIso: null, version: 1
    }}, {upsert: true});
}
}

// Enable the mode switch without changing saved profiles or an operator's explicit choice.
db.deploymentConfigurations.updateOne(
    {_id: 'deployment-configuration', interfaceModeSwitchEnabled: {$exists: false}},
    {$set: {interfaceModeSwitchEnabled: true}}
);

// Product presentation belongs to the operator's nginx landing configuration.
db.deploymentConfigurations.updateOne(
    {_id: 'deployment-configuration'},
    {$unset: {enabledWorkspaceTypes: ""}}
);

{
// Keep the original policy and consent IDs. Clear only the repeated lead in
// active, system-owned terms where the full introduction is also in the body.
const ids = ['', 'work:', 'community:'].flatMap(prefix =>
    ['', '-hu', '-de', '-es'].map(suffix => prefix + 'terms-default' + suffix + '-v1'));
const filter = {
    _id: {$in: ids}, documentType: 'terms', version: 1, active: true,
    createdUser: 'system', updatedUser: 'system'
};
for (const row of db.helpCenterRevisions.find(filter, {sections: 1}).toArray()) {
    const index = row.sections.findIndex(section => section.id === 'child-safety');
    const section = row.sections[index];
    if (!section?.blurb || typeof section.contentHtml !== 'string' || !section.contentHtml.startsWith('<p>' + section.blurb + '</p>')) continue;
    const updated = db.helpCenterRevisions.updateOne(
        {...filter, _id: row._id, sections: row.sections},
        {$set: {['sections.' + index + '.blurb']: ''}}
    );
    if (!updated.matchedCount) throw new Error('Terms changed during migration: ' + row._id);
}
}

{
// Split the old host marker from visibility. Keep lifecycle and workspace
// fields intact. Each document is converted atomically, including on retry.
const host = 'host only';
const legacy = {$or: [{status: 'H'}, {profileStatus: host}, {previousProfileStatus: host}]};
db.users.updateMany(legacy, [
    {$set: {
        gameSettings: {enabled: false, newContacts: false, met: false, excludeAfterSecondMeeting: false},
        profileStatus: {$cond: [
            {$in: [{$ifNull: ['$profileStatus', host]}, [host, '']]},
            {$switch: {
                branches: Object.entries({B: 'blocked', D: 'deleted', I: 'inactive', F: 'friends only'})
                    .map(([code, value]) => ({case: {$eq: ['$status', code]}, then: value})),
                default: 'public'
            }},
            '$profileStatus'
        ]},
        previousProfileStatus: {$cond: [{$eq: ['$previousProfileStatus', host]}, 'public', '$previousProfileStatus']}
    }},
    {$set: {status: {$cond: [
        {$eq: ['$status', 'H']},
        {$switch: {
            branches: Object.entries({blocked: 'B', deleted: 'D', inactive: 'I', 'friends only': 'F'})
                .map(([value, code]) => ({case: {$eq: ['$profileStatus', value]}, then: code})),
            default: 'A'
        }},
        '$status'
    ]}}}
]);
const defaults = {enabled: true, newContacts: true, met: false, excludeAfterSecondMeeting: false};
db.users.updateMany({$or: Object.keys(defaults).map(key => ({['gameSettings.' + key]: {$exists: false}}))}, [
    {$set: {gameSettings: {$mergeObjects: [defaults, '$gameSettings']}}}
]);
if (db.users.findOne(legacy)) throw new Error('Profile visibility migration did not complete.');
}

db.getCollection('chats').createIndex({ ownerId: 1, channelType: 1 }, { name: 'chat_resource_channel' });
db.getCollection('events').createIndex({ parentEventId: 1, eventType: 1, sourceId: 1 }, { name: 'event_generated_by_parent', partialFilterExpression: { generated: true } });

{
// Derive badges from the owner's actual rooms, including changes since installation.
const counters = {
    mainEvent: 'event', optionalSubEvent: 'subEvent', groupSubEvent: 'group',
    contact: 'contacts', serviceEvent: 'service', appSupport: 'appSupport', supportCase: 'appSupport',
    groupSupport: 'groupSupport', campaign: 'campaign', case: 'cases'
};
const keys = new Set(Object.values(counters));
const assetKeys = {Transport: 'cars', Accommodation: 'accommodation', Supplies: 'supplies'};
const excluded = new Set(['UR', 'B', 'D', 'I', 'T', 'TRASHED', 'TRASH', 'UNDER-REVIEW', 'UNDER REVIEW', 'BLOCKED', 'DELETED', 'INACTIVE']);
const syncMenuCounters = users => {
    const accounts = users.filter(user => !user.accountUserId && user.activities);
    const assets = new Map();
    const owners = {ownerUserId: {$in: accounts.map(user => user.userId)}};
    for (const asset of db.assets.find(owners, {_id: 0, ownerUserId: 1, type: 1, status: 1, 'requests.status': 1, 'requests.requestKind': 1})) {
        const key = assetKeys[asset.type];
        if (!key || excluded.has((asset.status ?? '').trim().toUpperCase())) continue;
        const counts = assets.get(asset.ownerUserId) ?? {};
        counts[key] = (counts[key] ?? 0) + 1;
        const pending = (asset.requests ?? []).filter(r =>
            (r.status ?? '').trim().toLowerCase() === 'pending' && (r.requestKind ?? '').trim().toLowerCase() !== 'manual');
        counts[key + 'Pending'] = (counts[key + 'Pending'] ?? 0) + pending.length;
        assets.set(asset.ownerUserId, counts);
    }
    const totals = new Map();
    const filter = {ownerUserId: {$in: users.map(user => user.userId)}, archivedAtIso: null, unread: {$gt: 0}};
    for (const row of db.chats.find(filter, {_id: 0, ownerUserId: 1, unread: 1, channelType: 1})) {
        const counts = totals.get(row.ownerUserId) ?? {all: 0};
        counts.all += row.unread;
        const key = counters[row.channelType];
        if (key) counts[key] = (counts[key] ?? 0) + row.unread;
        totals.set(row.ownerUserId, counts);
    }
    const updates = [];
    for (const user of users) {
        const counts = totals.get(user.userId) ?? {all: 0};
        const previous = user.activities?.chat ?? {};
        for (const key of keys) {
            if (key in previous) counts[key] ??= 0;
        }
        const fields = {};
        if ((user.activities?.chats ?? 0) !== counts.all ||
            Object.entries(counts).some(([key, value]) => (previous[key] ?? 0) !== value)) {
            fields['activities.chats'] = counts.all;
            fields['activities.chat'] = {...previous, ...counts};
        }
        const a = user.activities;
        const owned = assets.get(user.userId);
        if (!user.accountUserId && (owned || a?.asset)) {
            for (const key of Object.values(assetKeys)) {
                const total = owned?.[key] ?? 0;
                const pending = owned?.[key + 'Pending'] ?? 0;
                if (a[key] !== total) fields['activities.' + key] = total;
                if (a.asset?.[key] !== total) fields['activities.asset.' + key] = total;
                if (a.asset?.[key + 'Pending'] !== pending) fields['activities.asset.' + key + 'Pending'] = pending;
            }
        }
        if (!user.accountUserId && a?.feedbackCounts) {
            const feedback = (a.feedbackCounts.pending ?? 0) + (a.feedbackCounts.ownEvents ?? 0) + (user.menuCounters?.feedback ?? 0);
            if (a.feedback !== feedback) fields['activities.feedback'] = feedback;
        }
        if (Object.keys(fields).length) updates.push({updateOne: {filter: {_id: user._id}, update: {$set: fields}}});
    }
    if (updates.length && db.users.bulkWrite(updates).matchedCount !== updates.length) {
        throw new Error('Menu counters changed during migration.');
    }
};
const batch = [];
for (const user of db.users.find({userId: {$type: 'string'}}, {
    userId: 1, accountUserId: 1, 'activities.chat': 1, 'activities.chats': 1, 'menuCounters.feedback': 1,
    'activities.feedback': 1, 'activities.feedbackCounts': 1, 'activities.asset': 1,
    'activities.cars': 1, 'activities.accommodation': 1, 'activities.supplies': 1
})) {
    batch.push(user);
    if (batch.length === 500) syncMenuCounters(batch.splice(0));
}
if (batch.length) syncMenuCounters(batch);
}

{
// The original job keeps its run history, custom parameters and enabled state.
const rules = db.notificationRuleConfigs;
const now = new Date().toISOString();
const timing = {mode: 'interval', intervalMinutes: 10080, intervalSeconds: 604800, intervalAmount: 1,
    intervalUnit: 'weeks', month: null, dayOfMonth: null, time: '03:00', timezone: 'UTC', cronExpression: '0 0 3 ? * 4'};
const flag = (name, label, value) => ({
    key: 'jobs.process.randomGroups.' + name, label, labelKey: 'admin.params.field.jobs.process.randomGroups.' + name,
    group: 'Matched rooms', groupKey: 'admin.params.group.matched.rooms', valueType: 'text', numberValue: null,
    textValue: value, unit: '', strategy: '', strategyKey: '', readOnly: false,
    options: [{value: 'true', label: 'Yes', labelKey: 'yes'}, {value: 'false', label: 'No', labelKey: 'no'}]
});
const original = rules.findOne({baseGroupId: null, ruleKey: 'event-random-groups'});
if (original) {
    for (const kind of ['random', 'met']) {
        const ruleKey = 'event-' + kind + '-groups';
        const id = 'notification-rule-' + ruleKey;
        const label = 'admin.jobs.rule.event.' + kind + '.groups';
        const actionKey = 'event.scheduler.' + kind + '-groups';
        const scheduleSlots = [{id: 'run-window-1', frequency: 'weekly', date: '', dayOfWeek: 3,
            time: '03:00', timezone: 'UTC', cronExpression: timing.cronExpression, actionKey, enabled: true}];
        const parameters = (original.parameters ?? []).map(p => ({...p}));
        const min = parameters.find(p => p.key === 'jobs.process.randomGroups.minRoomSize');
        const max = parameters.find(p => p.key === 'jobs.process.randomGroups.maxRoomSize');
        // Replace the previous stock range, preserving operator-defined sizes.
        if (min?.numberValue === 2 && max?.numberValue === 4) {
            min.numberValue = max.numberValue = 6;
        }
        const add = entry => { if (!parameters.some(p => p.key === entry.key)) parameters.push(entry); };
        const balance = flag('requireGenderBalance', 'Require gender balance', 'true');
        add(balance);
        Object.assign(parameters.find(p => p.key === balance.key), {textValue: 'true', readOnly: true});
        if (kind === 'random') {
            const changes = {parameters, 'runState.scheduleStartsAtIso': now};
            if (!original.scheduleSlots?.length && original.timing?.intervalUnit === 'days' && original.timing.intervalAmount === 1) {
                Object.assign(changes, {timing, scheduleSlots});
            }
            rules.updateOne({_id: original._id, 'runState.scheduleStartsAtIso': {$exists: false}}, {$set: changes});
        } else {
            add(flag('excludeAfterSecondMeeting', 'Exclude after two meetings', 'false'));
            if (rules.findOne({baseGroupId: null, ruleKey})) continue;
            rules.updateOne({_id: id}, {$setOnInsert: {
                _id: id, syncKey: id, ruleKey, label, category: original.category, description: label + '.description',
                actionKey, triggerKind: 'scheduled_process', enabled: original.enabled, manualRunEnabled: true,
                adminManageable: true, priority: 201, channels: original.channels, timing, scheduleSlots, parameters,
                message: {}, runState: {currentStatus: 'idle', progressPercent: 0, pendingCount: 0,
                    progressDetail: 'Ready for the next scheduled slot.', scheduleStartsAtIso: now},
                runHistory: [], createdDate: now, updatedDate: now, createdUser: 'notification-registry', updatedUser: 'notification-registry'
            }}, {upsert: true});
        }
    }
}
}
