# MyScoutee tasks

## MSC-147

### Public pages, search and advertising

- [ ] **147.01 Angular routes** — Map `/{lang}/{mode}` and
  `/{lang}/{mode}/articles/{slug}` to the existing entry page for Dating,
  Work and Community in English, Hungarian, German and Spanish. Keep the
  current file layout, root URL, `?mode=` links and invitation redirects.
- [ ] **147.02 Article links** — Give cards real links. Reuse the article popup
  for direct visits and in-app clicks. Keep the URL, language and selection
  in sync on reload, Back, Forward, close and article changes (143.09).
  Check links to About, Partners, Privacy and Terms from the landing page.
- [ ] **147.03 Go public content** — Extend `Landing` and `IdeaPosts` to serve readable
  HTML before Angular starts. Resolve articles by workspace, language and
  stable slug, and group translations by `contentKey`. Reuse published records
  and covers. Return 404 for missing, unpublished or trashed articles.
- [ ] **147.04 Search and sharing** — Supply page-specific titles, descriptions,
  canonical URLs, Open Graph images and article JSON-LD. Link available
  translations with `hreflang`. Extend Base's `DeploymentConfigurationService`
  so branding updates preserve page metadata. Verify both products.
- [ ] **147.05 nginx and indexing** — Include the public routes and `/sitemap.xml`
  in the generated route inventory. Link the sitemap from `robots.txt`.
  Exclude private and token-bearing URLs from indexing. Verify direct requests
  and publication changes on the monolith and KVM, then check Google Search
  Console, ChatGPT Search crawler access and Facebook link previews.
- [ ] **147.06 Campaign measurement** — Extend the nginx traffic report to separate
  organic and paid sources by channel and campaign. Track the path through
  external browser handoff, registration, profile completion and first activity.
  Separate demo and returning logins from new accounts. Review consent and
  keep personal data out of campaign parameters.
- [ ] **147.07 Advertising eligibility** — Check Google Search Ads certification and
  Facebook/Instagram approval for dating services. Review the 18+ audience,
  demo disclosures and destinations. Recheck [OpenAI ad eligibility](https://openai.com/policies/ad-policies/)
  before considering paid ChatGPT campaigns.
- [ ] **147.08 Google Play** — After [publication](TODO-live.md#google-play-publication),
  review localized store listings, test campaign-specific listings and compare
  Google App Campaigns with Meta by cost per activated user.

## MSC-146

Use Go for server changes. Read the Java tests as a reference. Record new
differences in [server language gaps](reference/server-language-gaps.md).
Leave Java and Rust builds and ports out of this work.

### 146.01 · Full test coverage across Base, Server, Template, frontends and simulators

Review all products and layers, including Lite and Advanced. This replaces **143.19**.
Start from the [existing Lite checks](frontend-sharing.md#msc-13906--dating-lite-on-go)
and [1.6.0 regression tests](releases/v1.6.0.md#verification). Compare behavior
and assertions, including failures, permissions and retries. A table-driven
Go test may cover several Java cases. Include Go-specific behavior even
where no Java test exists.

- [ ] **Accounts and access** — Cover sign-in, session limits, consent,
  profile changes, Lite and Advanced, workspace boundaries, roles, privacy
  and media access in both products.
- [ ] **Discovery, events and communication** — Cover filters and paging,
  affinity and matching, rooms, membership, invitations, contacts, chat,
  unread counts, feedback and notifications.
- [ ] **Booking and payments** — Cover assets and services, pricing, baskets,
  saved cards, authorization, settlement, receipts, refunds and revenue.
- [ ] **Other domains and shared services** — Cover administration, groups,
  community, campaigns, content, help, email, localization, integrations,
  operator settings, Registry, scheduled work and common infrastructure.
- [ ] **Base, Template and product frontends** — Exercise shared behavior
  in each consumer, including entry points, navigation, forms, HTTP adapters,
  permission checks and error recovery. Use the existing frontend test runners.
- [ ] **Verify coverage** — Use Sonar and local line and branch reports to
  prioritize untested paths. Record results for each project separately.
  Map remaining Java cases to Go tests or a specific
  reason they do not apply. Keep unit and component tests independent of
  running services. Count database integration tests and browser E2E separately.
  Verify shared Base changes in Server and Template.

## MSC-143

### Frontend and related Go changes

- [ ] **143.02** Move the app installation button to its own **Settings** menu item.
- [ ] **143.03** Add a database flag to hide the Lite/Advanced bar and show only
  Lite. Allow operators to bring the bar back at any time without a new build.
  When only Lite is available, hide the workspace selector on the landing
  screen and inside the app. Simplify Rates and hide Advanced-only actions.

- [ ] **143.04** Use the profile dropdown for Standard and Host Only. Keep the
  three visibility levels in a separate compact control at the top right of
  the profile photo bar, matching the field visibility controls.
  - [ ] Check age on both `POST /auth/me/profile` and `POST /auth/me/profile-ext`.
    Calculate it from `birthday`, ignore the submitted `age` and reject invalid
    dates or users under 18 even when a request bypasses the form.
- [ ] **143.05** Offer two weekly random rooms in Lite. Keep the existing room
  for new contacts. Add an opt-in room for people who have met, using their
  ratings to recompute groups each round. Add a flag to exclude pairs after
  their second meeting. Decide where to put the choice in Rates.
- [ ] **143.06** Keep Met ordered by date and let members request a one-to-one
  chat from there. Implement the related profile and contact actions together.
  - [ ] Offer **Report** on a profile opened from a swipe card. Verify on the
    server that the reporter could see the profile, even without a shared event.
  - [ ] Let recipients report a contact message through the existing form.
    Verify chat access, the message and its sender without requiring a shared
    event. Preserve event chat checks.
  - [ ] Let members block and unblock contacts from chat. Show the blocked
    list in Settings with a red count. Enforce blocks on direct messages,
    calls and new contact requests, including in open sessions.
  - [ ] Offer **Leave chat** in the main chat window without opening the
    member list, blocking a contact or leaving an event.
  - [ ] On contact deletion, close the one-to-one channel in open sessions
    and prevent earlier chat approval from reopening it.
- [ ] **143.07** Keep existing group chats and event matching unchanged
  pending a decision on how blocks affect them.
  - [ ] Review excluding blocked pairs from new groups, recommendations
    through mutual contacts and priority lists for the same event suggestion.
    Allow both members to attend the same public event. Keep ratings for
    use after unblocking.
  - [ ] Decide whether to hide blocked messages in existing groups with
    a reveal option, allow a penalty-free exit and keep blocks private.
- [ ] **143.09** Allow horizontal swipes between open articles.
- [ ] **143.30** Show the demo registration button in bright red on page load.
  It currently looks faded until someone clicks it.

### Ideas to evaluate

- [ ] **143.12** Review Lite navigation. Consider opening Impressions from the
  profile or a crown on the avatar, moving Feedback to the relevant event or
  community, grouping My Assets with a Show All option and keeping Tickets
  separate. Review Contacts and Eligibility in the side menu. Decide whether
  the space next to the avatar should show Mingle Table or a single notification.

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
