import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { assertRegistryStatus } from '../../../lib/operator-contracts.mjs';

// The Mongo reset does not clear registry state. Only enroll on an explicitly
// selected local E2E stack whose registry and client volumes can be discarded.
function disposableRegistry(ctx) {
  const project = process.env.E2E_DISPOSABLE_REGISTRY_PROJECT;
  assert.equal(ctx.mode, 'e2e');
  assert.equal(new URL(ctx.http.baseUrl).origin, 'https://127.0.0.1');
  for (const [container, service] of [['registry-e2e', 'registry'], ['myscoutee', 'server'], ['nginx', 'nginx']]) {
    const labels = JSON.parse(execFileSync('docker', ['inspect', '-f', '{{json .Config.Labels}}', container]));
    assert.equal(labels['com.docker.compose.project'], project);
    assert.equal(labels['com.docker.compose.service'], service);
    assert.match(labels['com.docker.compose.project.config_files'], /docker-compose\.e2e\.yml(?:,|$)/);
  }
  return (args, draft) => JSON.parse(execFileSync('docker', ['exec', '-i', 'registry-e2e', '/registry', ...args], {
    input: JSON.stringify(draft), timeout: 15000, encoding: 'utf8', stdio: 'pipe'
  }));
}

export async function verifyEnrollment(ctx, headers, inspection, initialNodeState) {
  const cli = disposableRegistry(ctx);
  const get = async (path, params) => (await ctx.http.get('/api/operator/' + path, { headers, params })).data;
  const post = async (path, json, extra = {}) => (await ctx.http.post('/api/operator/' + path, {
    headers: { ...headers, ...extra }, json, timeoutMs: 12000
  })).data;
  const registered = await post('registry/register', {
    registryBaseUrl: inspection.baseUrl, expectedRegistryScope: inspection.registryIdentity.registryScope
  });
  const status = assertRegistryStatus(registered.status, 'registered deployment', { expectedMode: 'DEMO' });
  assert.equal(status.lifecycle, 'REGISTERED');
  const enrollment = status.enrollment;
  const id = enrollment.deploymentCode;
  assert.match(id, /^dep_[a-f0-9]{32}$/);
  assert.match(enrollment.installationTestBatchId, /^batch_[a-f0-9]{32}$/);
  assert.ok(enrollment.installationTestLedgerIndex > 0);
  assert.ok(['MISSING', 'READY'].includes(initialNodeState), initialNodeState);
  const firstBinding = initialNodeState === 'MISSING';
  assert.equal(registered.created, firstBinding, 'registration is idempotent by deployment key');
  assert.equal(registered.leaderboardTotalDelta, firstBinding ? 1 : 0);
  assert.equal(registered.leaderboardEntry.rowId, id);
  assert.deepEqual(registered.leaderboardUpserts, [registered.leaderboardEntry]);
  assert.deepEqual(registered.removedLeaderboardEntryIds, []);
  assert.deepEqual((await get('registry')).enrollment, enrollment);
  assert.deepEqual((await post('registry/retry')).enrollment, enrollment);
  const board = await get('leaderboard', { view: 'unclaimed', limit: 100 });
  assert.equal(board.items.filter(row => row.rowId === id && row.weightNumerator === '0').length, 1);
  assert.equal(board.snapshot.throughLedgerIndex, enrollment.installationTestLedgerIndex);
  assert.equal((await get('claim')).status.claimed, false);

  await verifyPublication(ctx, headers, cli, get);
  const group = await verifyReview(cli, id, get, post);
  verifyCase(cli, id);
  return { id, group };
}

async function verifyPublication(ctx, headers, cli, get) {
  const draft = {
    protocol_version: '1', publication_id: randomUUID(), kind: 'GENERAL', severity: 'NOTICE',
    published_at: new Date(Date.now() - 60000).toISOString().slice(0, 19) + 'Z',
    localizations: [{ locale: 'en', title: 'Operator notice', body: 'New deployment registered.' }],
    links: [{ relation: 'details', url: 'https://community.example.test/notice' }]
  };
  const publish = () => cli(['publish-announcement', '--file', '-'], draft);
  const first = publish();
  assert.equal(first.duplicate, false);
  assert.deepEqual(publish(), { ...first, duplicate: true });
  const feed = await get('announcements', { kind: 'GENERAL', limit: 10 });
  const visible = feed.items.filter(row => row.announcementId === first.announcement.announcement_id);
  assert.equal(visible.length, 1);
  assert.deepEqual(visible[0].localizations, draft.localizations);
  assert.deepEqual(visible[0].links, draft.links);
  assert.equal(visible[0].announcementHash, first.announcement.announcement_hash);
  assert.equal(feed.snapshot.throughSequence, first.announcement.sequence);

  const second = cli(['publish-announcement', '--file', '-'], { ...draft, publication_id: randomUUID() });
  const params = { kind: 'GENERAL', limit: 1 };
  const page = await get('announcements', params);
  assert.equal(page.items[0].announcementId, second.announcement.announcement_id);
  assert.ok(page.nextCursor);
  const late = cli(['publish-announcement', '--file', '-'], { ...draft, publication_id: randomUUID() });
  const next = await get('announcements', { ...params, cursor: page.nextCursor });
  assert.deepEqual(next.snapshot, page.snapshot);
  assert.deepEqual(next.items, visible);
  assert.equal((await get('announcements', params)).items[0].announcementId, late.announcement.announcement_id);
  for (const invalid of [{ kind: 'SECURITY' }, { cursor: page.nextCursor + '!' }]) {
    await ctx.http.get('/api/operator/announcements', {
      headers, params: { ...params, cursor: page.nextCursor, ...invalid }, expectedStatus: 400
    });
  }
  const time = offset => new Date(Date.now() + offset).toISOString().slice(0, 19) + 'Z';
  const expired = cli(['publish-announcement', '--file', '-'], {
    ...draft, publication_id: randomUUID(), kind: 'MAINTENANCE', published_at: time(-7200000), expires_at: time(-3600000)
  });
  const maintenance = { kind: 'MAINTENANCE', limit: 10 };
  const active = await get('announcements', maintenance);
  assert.ok(!active.items.some(row => row.announcementId === expired.announcement.announcement_id));
  const history = await get('announcements', { ...maintenance, includeExpired: true });
  assert.equal(history.items[0].announcementId, expired.announcement.announcement_id);
  const scheduled = cli(['publish-announcement', '--file', '-'], {
    ...draft, publication_id: randomUUID(), kind: 'SECURITY', published_at: time(3600000)
  });
  const security = await get('announcements', { kind: 'SECURITY', includeExpired: true });
  assert.ok(!security.items.some(row => row.announcementId === scheduled.announcement.announcement_id));
}

async function verifyReview(cli, id, get, post) {
  const company = {
    legalName: 'E2E Cooperative', registrationNumber: 'E2E-REG-1', jurisdiction: 'Slovakia',
    registeredAddress: 'Private Street 7, Bratislava', website: 'https://example.test',
    verificationContactName: 'E2E Reviewer', verificationContactRole: 'Director',
    verificationContactEmail: 'reviewer@example.test', authorityAttested: true
  };
  for (const decision of ['rejected', 'approved']) {
    const claim = await post('claim', company, { 'Idempotency-Key': randomUUID() });
    const group = claim.status.operatorGroupId;
    assert.ok(group);
    assert.equal(claim.status.verificationStatus, 'PENDING_REVIEW');
    assert.deepEqual(claim.removedLeaderboardEntryIds, [id]);
    assert.deepEqual((await get('claim')).submission, company);
    const pending = cli(['list-operator-claims', '--status', 'PENDING_REVIEW', '--limit', '100']);
    const summary = pending.items.find(item => item.deployment_id === id);
    assert.equal(summary.group_id, group);
    assert.equal(summary.verification_status, 'PENDING_REVIEW');
    assert.doesNotMatch(JSON.stringify(pending), /reviewer@example\.test|Private Street/);
    const detail = () => cli(['show-operator-claim', '--deployment-id', id]);
    const privateClaim = detail();
    assert.equal(privateClaim.claim_action_id, summary.claim_action_id);
    assert.equal(privateClaim.verification_contact_email, company.verificationContactEmail);
    assert.equal(privateClaim.registered_address, company.registeredAddress);
    const args = [
      decision === 'approved' ? 'approve-operator-claim' : 'reject-operator-claim',
      '--deployment-id', id, '--claim-action-id', summary.claim_action_id, '--group-id', group,
      '--legal-name', company.legalName, '--reviewer-id', 'network-review-team',
      '--review-reference', 'case:e2e-review', '--idempotency-key', randomUUID()
    ];
    if (decision === 'rejected') args.push('--reason-code', 'identity-not-verified');
    const review = cli(args);
    assert.equal(review.duplicate, false);
    assert.partialDeepStrictEqual(review.receipt, {
      decision, reviewer_id: 'network-review-team', review_reference: 'case:e2e-review', deployment_id: id, group_id: group
    });
    assert.ok(review.receipt.signature && review.receipt.review_hash);
    assert.deepEqual(cli(args), { ...review, duplicate: true });
    const final = detail();
    assert.equal(final.verification_status, decision.toUpperCase());
    const overview = await get('claim');
    assert.equal(overview.status.verificationStatus, final.verification_status);
    assert.deepEqual(overview.submission, company);
    const listed = cli(['leaderboard', '--view', 'claimed', '--limit', '100']).items.find(row => row.group_id === group);
    const publicPage = await get('leaderboard', { view: 'claimed', limit: 100 });
    assert.doesNotMatch(JSON.stringify(publicPage), /reviewer@example\.test|Private Street/);
    const row = publicPage.items.find(item => item.groupId === group);
    assert.equal(row.claimState, decision);
    assert.equal(listed.claim_state, decision);
    assert.equal(row.label, company.legalName);
    assert.equal(listed.label, row.label);
    if (decision === 'rejected') {
      assert.equal(review.receipt.reason_code, 'identity-not-verified');
      assert.ok(!final.approved_at);
      assert.equal(row.shareNumerator, '0');
      assert.equal(row.shareDenominator, '1');
      assert.throws(() => cli([...args.slice(0, -1), 'authority-not-verified']), error =>
        error.status === 1 && /idempotency_key/.test(error.stdout));
      company.registrationNumber = 'E2E-REG-2';
    } else {
      assert.ok(final.approved_at);
      assert.equal(row.eligibilityStatus, 'active');
      return group;
    }
  }
}

function verifyCase(cli, id) {
  const evidence = 'sha256:' + 'a'.repeat(64);
  const flag = ['flag-registry-case', '--subject-type', 'deployment', '--subject-id', id, '--category', 'qmau-anomaly',
    '--severity', 'warning', '--evidence-hash', evidence, '--reference', 'review:e2e-flag',
    '--actor-id', 'network-review-team', '--idempotency-key', randomUUID()];
  const opened = cli(flag);
  const caseId = opened.case.case_id;
  assert.equal(opened.duplicate, false);
  assert.equal(opened.case.subject_id, id);
  assert.equal(opened.case.status, 'OPEN');
  assert.ok(opened.event.signature);
  assert.deepEqual(cli(flag), { ...opened, duplicate: true });
  const active = () => cli(['list-registry-cases', '--status', 'OPEN', '--limit', '100']).items.some(item => item.case_id === caseId);
  assert.ok(active());
  const cleared = cli(['clear-registry-case', '--case-id', caseId, '--reference', 'resolution:e2e-clear',
    '--actor-id', 'network-review-team', '--idempotency-key', randomUUID()]);
  assert.equal(cleared.case.status, 'CLEARED');
  assert.equal(cleared.case.flag_evidence_hash, evidence);
  assert.ok(cleared.case.clear_event_index > cleared.case.flag_event_index);
  assert.deepEqual(cli(['show-registry-case', '--case-id', caseId]), cleared.case);
  assert.equal(active(), false);
}
