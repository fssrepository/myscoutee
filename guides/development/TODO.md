# MyScoutee tasks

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

[Why earlier approaches were set aside](reference/archived-proposals.md#december-decisions)
