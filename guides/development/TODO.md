# MyScoutee tasks

**MSC-148** · [Chat invitations, blocking, Game and Home cards](reference/completed-tasks.md#chat-and-game-follow-up) · [Remaining non-demo and VM checks](TODO-live.md#148057--contacts-blocking-and-leaving-a-chat)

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
