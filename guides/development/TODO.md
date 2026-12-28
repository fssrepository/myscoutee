# MyScoutee tasks

**MSC-148** · [Chat invitations, blocking, Game and Home cards](reference/completed-tasks.md#chat-and-game-follow-up) · [Remaining non-demo and VM checks](TODO-live.md#148057--contacts-blocking-and-leaving-a-chat)

## MSC-150

After MSC-148 is complete, start a new `MSC-150` branch before MSC-149.

### Public pages, search and advertising

- [ ] **150.01 Angular routes** — Map `/{lang}/{mode}` and
  `/{lang}/{mode}/articles/{slug}` to the existing entry page for Dating,
  Work and Community in English, Hungarian, German and Spanish. Keep the
  current file layout, root URL, `?mode=` links and invitation redirects.
- [ ] **150.02 Article links** — Give cards real links. Reuse the article popup
  for direct visits and in-app clicks. Keep the URL, language and selection
  in sync on reload, Back, Forward, close and article changes (148.07).
  Check links to About, Partners, Privacy and Terms from the landing page.
- [ ] **150.03 Go public content** — Extend `Landing` and `IdeaPosts` to serve readable
  HTML before Angular starts. Resolve articles by workspace, language and
  stable slug, and group translations by `contentKey`. Reuse published records
  and covers. Return 404 for missing, unpublished or trashed articles.
- [ ] **150.04 Search and sharing** — Supply page-specific titles, descriptions,
  canonical URLs, Open Graph images and article JSON-LD. Link available
  translations with `hreflang`. Extend Base's `DeploymentConfigurationService`
  so branding updates preserve page metadata. Verify both products.
- [ ] **150.05 nginx and indexing** — Include the public routes and `/sitemap.xml`
  in the generated route inventory. Link the sitemap from `robots.txt`.
  Exclude private and token-bearing URLs from indexing. Verify direct requests
  and publication changes on the monolith and KVM, then check Google Search
  Console, ChatGPT Search crawler access and Facebook link previews.
- [ ] **150.06 Campaign measurement** — Extend the nginx traffic report to separate
  organic and paid sources by channel and campaign. Track the path through
  external browser handoff, registration, profile completion and first activity.
  Separate demo and returning logins from new accounts. Review consent and
  keep personal data out of campaign parameters.
- [ ] **150.07 Advertising eligibility** — Check Google Search Ads certification and
  Facebook/Instagram approval for dating services. Review the 18+ audience,
  demo disclosures and destinations. Recheck [OpenAI ad eligibility](https://openai.com/policies/ad-policies/)
  before considering paid ChatGPT campaigns.
- [ ] **150.08 Google Play** — After [publication](TODO-live.md#google-play-publication),
  review localized store listings, test campaign-specific listings and compare
  Google App Campaigns with Meta by cost per activated user.

## MSC-149

### Release checks for a later run

- [ ] **149.01** Run GitHub Actions and GitLab CI on their runners. Verify a
  full DEB for `x.y.0` and a partial update for a patch. Check the DEB and
  checksum on GitHub and test GitLab's manual deployment on VMware.

### Next Netcup maintenance window

- [ ] **149.02** When 1.6.2 is available, rehearse the direct **1.6.1 → 1.6.2**
  update on VMware with app 1.6.1 on the 1.5.0 DEB. Skip the
  [archived 1.6.0 installer](releases/v1.6.0.md#archived-debian-package).
  After a successful rehearsal and approval, back up Netcup, update it
  and verify the app version, data and service health.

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

## MSC-151

### Performance

#### Pagination and data loading

- [ ] **151.20** Trace the client and server pagination contracts. Pass
  `nextCursor` back unchanged. Identify callers that still calculate page
  numbers or offsets. For deep pages, continue from the last sort values
  and a unique ID using a matching compound index. Check how many documents
  MongoDB reads with `skip`, full counts and in-memory slicing. Decide which
  views need exact totals and when they need them.
- [ ] **151.21** Check chat lists, history around a selected message and
  member lists in both products. Include membership changes and resource
  chats. Compare page IDs over HTTP and in local mode with tied timestamps,
  concurrent inserts, a larger first page, changed page sizes and a short
  final page.
- [ ] **151.22** Review community cases, scheduled tasks, announcements,
  votes and groups. Preserve each sort order and the separate calendar range
  query. Check the boundary between selected invitees and parent members,
  plus contact, event member and payment candidate pickers.
- [ ] **151.23** Move the remaining filtering, sorting and cursor handling
  for `/activities/rates/page` into MongoDB. Preserve visibility, campaign
  summaries and filter counts. Compare Go, Java, Rust and local results.
  Check feedback where the event list ends and evaluations begin.
- [ ] **151.24** Review asset and service searches, availability and checkout
  slots, event lists and tickets. Preserve rounded distances, languages,
  price and policy ordering, booking overlaps, daily totals and the distinction
  between pending requests and confirmed bookings.
- [ ] **151.25** Check remaining full reads and deep pages in articles,
  admin affinity trees, active user and revenue reports, campaigns, photos,
  game cards, saved payment methods, contributions and integration events.
  Distinguish small snapshots from unbounded queries before changing them.
- [ ] **151.26** Identify slow list and dashboard responses. Load large
  sections separately where the screen can wait for them. Preserve counts
  across lists and refresh behavior.
- [ ] **151.27** Compare the current in-memory store with per-record
  IndexedDB storage. Loading once makes subsequent local reads cheap.
  Measure startup, reads, writes, memory and responsiveness
  before deciding. Include chat `idsByChatKey`, context and status filters,
  offline writes, demo data and reset.

[Why earlier approaches were set aside](reference/archived-proposals.md#december-decisions)
