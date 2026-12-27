# MyScoutee tasks

## MSC-143

- [ ] **143.02** Move the app installation button to its own **Settings** menu item.
- [ ] **143.03** Add a database flag to hide the Lite/Advanced bar and show only
  Lite. Allow operators to bring the bar back at any time without a new build.
  When only Lite is available, hide the workspace selector on the landing
  screen and inside the app. Simplify Rates and hide Advanced-only actions.

### Product notes from December 24–26

- [ ] **143.04** Use the profile dropdown for Standard and Host Only. Keep the
  three visibility levels in a separate compact control at the top right of
  the profile photo bar, matching the field visibility controls.
- [ ] **143.05** Offer two weekly random rooms in Lite. Keep the existing room
  for new contacts. Add an opt-in room for people who have met, using their
  ratings to recompute groups each round. Add a flag to exclude pairs after
  their second meeting. Decide where to put the choice in Rates.
- [ ] **143.06** Let members request a one-to-one chat from Met, report someone
  from their profile and block them from chat. Keep Met ordered by date.
  Open the blocked list from a separate Settings item with a red count.
- [ ] **143.07** Review the proposed block rules. A block by either member
  prevents direct messages and new shared group assignments or recommendations,
  including indirect matches through mutual contacts. Keep ratings for use
  after unblocking. Both members may still attend the same public event.
  Preserve existing group chats. Consider hiding blocked messages with a reveal
  option, allowing a penalty-free exit and keeping blocks private.
- [ ] **143.08** Change the entry label to **Login / Sign Up**. Fix the
  redirect after a successful demo admin sign-in. The app returns to the
  landing page and leaves the demo session stuck. Investigate other cases
  where the demo session gets stuck. Verify Firebase sign-in after ending
  either a demo session or a regular session.
- [ ] **143.09** Allow horizontal swipes between open articles.
- [ ] **143.10** Fix the duplicated Child Safety heading and body.
- [ ] **143.11** Investigate why a Stripe bar appears during demo card tokenization.
- [ ] **143.30** Show the demo registration button in bright red on page load.
  It currently looks faded until someone clicks it.

### Ideas to evaluate

- [ ] **143.12** Review Lite navigation. Consider opening Impressions from the
  profile or a crown on the avatar, moving Feedback to the relevant event or
  community, grouping My Assets with a Show All option and keeping Tickets
  separate. Review Contacts and Eligibility in the side menu. Decide whether
  the space next to the avatar should show Mingle Table or a single notification.
- [ ] **143.13** Compare local APK and AAB builds with the current GitHub build
  before deciding where to run them.
- [ ] **143.14** Review SEO and assess Google Play and OpenAI advertising alongside Facebook.

### Work deferred in December

- [ ] **143.19** Complete Dating Lite Go unit tests in Base and Server. Compare
  the [existing coverage](frontend-sharing.md#msc-13906--dating-lite-on-go)
  with the Java tests. The December 22 release prioritized
  [high-risk cases](releases/v1.6.0.md) as credits ran low.
  Cover only the gaps in login, profile and mode
  changes, visibility, filtering, pagination, matching, room assignment,
  contact permissions, chat and counters. Run without a database or server.

## Release checks for a later run

- [ ] **143.17** Run GitHub Actions and GitLab CI on their runners. Verify a
  full DEB for `x.y.0` and a partial update for a patch. Check the DEB and
  checksum on GitHub and test GitLab's manual deployment on VMware.

## Next Netcup maintenance window

- [ ] **143.18** When 1.6.2 is available, rehearse the direct **1.6.1 → 1.6.2**
  update on VMware with app 1.6.1 on the 1.5.0 DEB. Skip the
  [archived 1.6.0 installer](releases/v1.6.0.md#archived-debian-package).
  After a successful rehearsal and approval, back up Netcup, update it
  and verify the app version, data and service health.

## Separate Google Play publication

- [ ] **141.04** The owner signs the mobile release manually and uploads it to Google Play.

The [Google Play checklist](TODO-google-play.md) tracks Play Console setup.
Its [development section](TODO-google-play.md#application-development) tracks
server-side age checks, contact blocking, message and profile reports,
leaving chat, revoking chat access after contact deletion, and live Stripe
and Barion card registration. See **143.06–07** for matching and group chats.

## Performance

### Pagination and data loading

- [ ] **143.20** Trace the client and server pagination contracts. Pass
  `nextCursor` back unchanged. Identify callers that still calculate page
  numbers or offsets. For deep pages, continue from the last sort values
  and a unique ID using a matching compound index. Check how many documents
  MongoDB reads with `skip`, full counts and in-memory slicing. Decide which
  views need exact totals and when they need them.
- [ ] **143.21** Check chat lists, history around a selected message and
  member lists in both products. Include membership changes and resource
  chats. Compare page IDs over HTTP and in local mode with tied timestamps,
  concurrent inserts, a larger first page, changed page sizes and a short
  final page.
- [ ] **143.22** Review community cases, scheduled tasks, announcements,
  votes and groups. Preserve each sort order and the separate calendar range
  query. Check the boundary between selected invitees and parent members,
  plus contact, event member and payment candidate pickers.
- [ ] **143.23** Move the remaining filtering, sorting and cursor handling
  for `/activities/rates/page` into MongoDB. Preserve visibility, campaign
  summaries and filter counts. Compare Go, Java, Rust and local results.
  Check feedback where the event list ends and evaluations begin.
- [ ] **143.24** Review asset and service searches, availability and checkout
  slots, event lists and tickets. Preserve rounded distances, languages,
  price and policy ordering, booking overlaps, daily totals and the distinction
  between pending requests and confirmed bookings.
- [ ] **143.25** Check remaining full reads and deep pages in articles,
  admin affinity trees, active user and revenue reports, campaigns, photos,
  game cards, saved payment methods, contributions and integration events.
  Distinguish small snapshots from unbounded queries before changing them.
- [ ] **143.26** Identify slow list and dashboard responses. Load large
  sections separately where the screen can wait for them. Preserve counts
  across lists and refresh behavior.
- [ ] **143.27** Compare the current in-memory store with per-record
  IndexedDB storage. Loading once makes subsequent local reads cheap.
  Measure startup, reads, writes, memory and responsiveness
  before deciding. Include chat `idsByChatKey`, context and status filters,
  offline writes, demo data and reset.

[Why earlier approaches were set aside](reference/archived-proposals.md#december-decisions)
