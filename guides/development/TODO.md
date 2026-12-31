# MyScoutee tasks

## MSC-152

### Keep the Template developer platform aligned with Go and Angular

Template supports seven servers and two frontends. Make shared changes in
the repositories that own the affected features and verify both products
where they use the same code. Backend development stays on Go and Angular.
Backend-specific Java and Rust ports are outside MSC-152.

- [ ] **152.01** Bring React up to date with Angular across Components,
  Base and Template. Extend the existing Vitest tests for the affected flows.
  Start with incoming chat requests, blocked contacts and navigation from
  notifications. During React SmartList parity work, profile ID lookups
  in `packages/react/src/list-store.ts` against the Angular behavior.
  For the Template member chat, replace the remaining Base Angular
  thread scans for actions, reactions and read receipts with SmartList
  key lookups. Verify message details and channel unread counts.
  See the [list review](frontend-sharing.md#angular-lists-and-local-data-on-2026-12-29).
- [ ] **152.02** Port missing Go behavior used by Template to Java, Rust,
  Python, Node.js, .NET and PHP. Compare Base handlers and Template entry
  points with Go, starting with deployment schema compatibility, chat
  access, message paging and notification delivery. Use the Go tests as
  examples of the expected behavior.

Additional server tests are optional per language. Extend the existing
JUnit or Rust tests where useful. React regression tests take priority.

## MSC-149

### Release checks for a later run

- [ ] **149.01** Run GitHub Actions and GitLab CI on their runners. Verify a
  full DEB for `x.y.0` and a partial update for a patch. Check the DEB and
  checksum on GitHub and test GitLab's manual deployment on VMware.
  Confirm the Android build passes `verify:apk` for the release version
  and embeds the matching web build.

### Next Netcup maintenance window

- [ ] **149.02** When 1.6.2 is available, rehearse the direct **1.6.1 → 1.6.2**
  update on VMware with app 1.6.1 on the 1.5.0 DEB. Skip the
  [archived 1.6.0 installer](releases/v1.6.0.md#archived-debian-package).
  After a successful rehearsal and approval, back up Netcup, update it
  and verify the app version, data and service health.
