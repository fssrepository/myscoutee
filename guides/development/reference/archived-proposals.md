# Archived development proposals

The first two sections preserve proposals cancelled on December 22, 2026.
They use the original task numbers. [December decisions](#december-decisions)
record why other ideas were set aside.

## MSC-142 · 1.6.1 stabilization and redesigns

The original proposal covered the 1.6.0 findings and the
deferred checks in 1.6.1. Revisit the redesigns below where smaller fixes
cannot meet the need.
Review the scope before implementation and repeat the [Chrome checks](#javascript-loading-at-sign-in-and-on-first-use)
for any affected client.

- **142.01** Pagination contracts — Check which clients already return
  `nextCursor` unchanged and which calculate page numbers or offsets.
  For deep pages, continue after the last sort values and unique ID using
  the matching compound index. Update clients that calculate offsets together
  with the servers. Decide separately whether exact totals are required.
  For `/activities/rates/page`, move filtering, ordering and cursor handling
  into MongoDB across Java, Go and Rust. Preserve campaign summaries,
  visibility rules and the filter counts without loading all matching ratings.
- **142.02** Shared list and dashboard behavior — Separate large response
  sections or redesign shared list loading only where screens need a new
  data flow. Preserve cross-list counts and refresh behavior.
- **142.03** Local storage — Consider per-record IndexedDB storage only
  if startup, read, write, memory and UI responsiveness measurements justify
  replacing the existing in-memory approach. Check chat `idsByChatKey`,
  context and status filters, offline writes, demo data and reset.
- **142.04** Reproduce and fix outstanding 1.6.0 defects. Complete the
  remaining checks on the affected server, web and Android builds and
  prepare the 1.6.1 stabilization release.

## MSC-143 · Reusable components and React template

Cancelled.
MSC-139 can ship independently.

- **143.01** Revisit a full React client as a
  future replacement for the small Base demonstration in the template.
  This requires a separate implementation and testing budget.
- **143.02** Keep `myscoutee-components` focused on reusable UI. Start
  with SmartList. Test row identity, ordering and cursor changes in local
  TypeScript specs without mocking Angular component internals. Keep Angular
  tests for rendering, inputs and events. Verify affected flows in both
  applications with the existing E2E suites and [Chrome checks](#javascript-loading-at-sign-in-and-on-first-use).
- **143.03** Expose one existing control through Angular Elements.
  Add small React and Vue examples in `myscoutee-components` using the same
  built Web Component without a template checkout or backend. For example,
  pass `value` to `RateComponent` and display the result of `valueChange`.
  Check both examples in headless Chrome. Keep the existing Angular imports
  and builds working without loading the examples or the Elements bundle.

## JavaScript loading at sign-in and on first use

Before and after client changes, use headless Chrome DevTools with the same
production build profile, account, data and navigation. Start each route
independently. Compare entry, sign-in and first use with a hard reload
and cache disabled, then a normal reload with a warm cache. Reuse the
[chat baseline](server-performance-1.6.0.md#msc-136-javascript-loading-before-pagination)
where applicable.

Record script names, requests, transferred and decoded bytes and cache hits.
Trace unexpected dependencies through Initiator and the build graph, including
shared imports, re-exports and type-only imports. Batch the functional checks
across the affected screens. Run profiles and npm builds serially.

## December decisions

### Updating only the website

On December 22 we stopped and reverted an attempt to move web serving
rules to the frontend. The [frontend workflow](https://github.com/fssrepository/myscoutee-frontend/blob/v1.6.1/.github/workflows/frontend.yml)
already builds the website and Android app independently of Backend.
The [nginx image](../../../server/docker/images/nginx/prod/Dockerfile) also
contains the [rules for forwarding API, WebSocket, MCP and payment requests](../../../config/nginx/http/routing.conf).
Moving the entire configuration would make the frontend responsible for
server changes. Moving only the static files and cache rules would still
leave Backend assembling that image.

At the time, every [deployment option](../../../.github/workflows/partial.yml)
included the server. A website-only release would also require a change
to those options.

### Other decisions

| Idea | Why it was set aside |
| --- | --- |
| Hide Friends Only and Host Only in Lite (Dec 16) | The decision was to hide Calendar and Affiliate only. Keep the saved visibility choices. The proposed profile layout changes where the controls appear. |
| Replace Go `net/http` with `fasthttp` (Dec 19) | With database reads the improvement did not repeat. The adapter also stalled the WebSocket handshake and delayed cancellation. See the [HTTP comparison](server-performance-1.6.0.md#http-server-decision). |
| Use Hyper directly in Rust (Dec 19) | The [in-memory comparison](server-performance-1.6.0.md#http-server-decision) showed the same p95. No database-backed gain was established to justify replacing Axum routing and validation. |
| Reduce Rust worker threads or limit memory allocation arenas (Dec 19) | [Reducing Tokio workers from 12 to 2](server-performance-1.6.0.md#rust-monolith-controls) did not reliably save memory. Limiting glibc arenas saved memory but increased response times and reduced throughput. |
| Wrap every Base server language in one package format (Dec 20) | The first attempt added different names and extra steps to local development. The [Base build matrix](https://github.com/fssrepository/myscoutee-base/blob/v1.6.1/config/packaging/packages.py) now versions targets together and preserves each language's package layout. |
| Move the 1.6.0 tag to squash older MSC-141 commits (Dec 22) | Published web, APK and server manifests already identify the original revision. Moving the tag would invalidate that match. |
| Replace LLD with mold (Dec 26) | The [paired Template link test](server-performance-1.6.0.md#what-changes-the-result) saved 91 ms. [MSC-144](server-performance-1.6.0.md#msc-144-rust-release-builds) traced the faster repeat builds to cached code. The release compiler settings stayed fixed. |
| Add an Admin / Operator switch (Dec 26) | Separate accounts were chosen for the release on December 23. The proposed switch for users with both permissions was dropped. |

### Pagination and data loading

The December 17 attempt changed many clients and queries at once during
the Go and Rust port. It was reverted. On December 19 we kept the focused
[list query fixes](server-performance-1.6.0.md#msc-136-backend-list-latency)
and [client fixes](server-performance-1.6.0.md#msc-137-javascript-loading-and-page-requests).
Changes to how clients request pages were deferred for review one screen
at a time. If shared imports change, compare [cold and warm JavaScript loads](#javascript-loading-at-sign-in-and-on-first-use)
at sign-in and when opening the affected list.
