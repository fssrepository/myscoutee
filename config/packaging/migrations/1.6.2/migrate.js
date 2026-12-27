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
    if (!section?.blurb || !section.contentHtml?.startsWith('<p>' + section.blurb + '</p>')) continue;
    const updated = db.helpCenterRevisions.updateOne(
        {...filter, _id: row._id, sections: row.sections},
        {$set: {['sections.' + index + '.blurb']: ''}}
    );
    if (!updated.matchedCount) throw new Error('Terms changed during migration: ' + row._id);
}
}
