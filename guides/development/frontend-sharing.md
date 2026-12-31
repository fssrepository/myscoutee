# MSC-139 · Angular sharing progress

Updated 2026-12-22. [Release checklist](TODO.md#msc-141--160-release)

**All 115 selected implementations use Base. The follow-up review is complete for all 40 files.** The 40 are part of the 70 reviewed at checkpoint 13. See [checkpoint 14](#checkpoint-14--final-review-of-the-40-paths) for the decisions, including the operator work across different filenames.

| Scope under `src/app` | Baseline | Now | Net change |
| --- | ---: | ---: | ---: |
| Template files | 305 | 15 | −290 |
| Backend frontend files | 1,133 | 1,014 | −119 |
| Backend TypeScript files excluding tests | 683 | 596 | −87 |
| Backend TypeScript lines excluding tests | 220,707 | 192,671 | −28,036 |

The backend retired 211 original paths and added 92, including extensions and tests. Of the original 244 matches, 206 have left the backend and two others have moved within Base. Of the 36 paths still present on both sides, 35 come from the final 40. One earlier path now contains the product’s leaderboard styles. The template retains 13 example files, registration and its integration test.

| Paths compared | Count | Same path today | Awaiting review |
| --- | ---: | ---: | ---: |
| Earlier moves, including four paths resolved before the 70-file review | 59 | 0 | 0 |
| Shared implementations | 115 | 1 | 0 |
| Additional specs | 42 | 12 | 0 |
| Additional application, configuration and data files | 28 | 23 | 0 |
| **Total** | **244** | **36** | **0** |

[Remaining matches by area](#remaining-matches-by-area) · [Checkpoints](#checkpoints) · [Component configuration review](#component-configuration-review)

## Original comparison and current ownership

The baseline is template `a90c08c`, backend frontend `c31b50ae8` (parent `0133f522d`) and Base `f013654`. The table follows the [server comparison](../../../myscoutee-base/guides/development/extraction/20261017-template-myscoutee-source-comparison.md). Counts include all tracked files under each original `src/app`, including tests, templates, styles and data. A match requires the same relative path. “Identical” compares Git blobs. “Changed” counts different contents at the same path.

“Base” counts original template paths still at the same location in Base. “Removed” counts original backend paths absent from the backend. “Retained” counts original matches still present on both sides. A path can disappear when several files move into one shared implementation. The page bootstrap, global styles and test setup are tracked separately below.

| Area | Template | Backend | Identical | Changed | Base | Removed | Retained |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Sample Card | 13 | 0 | 0 | 0 | 0 | 0 | 0 |
| activity | 0 | 117 | 0 | 0 | 0 | 0 | 0 |
| admin | 0 | 50 | 0 | 0 | 0 | 0 | 0 |
| app | 8 | 9 | 0 | 8 | 8 | 4 | 4 |
| asset | 0 | 24 | 0 | 0 | 0 | 0 | 0 |
| core/accounts | 33 | 70 | 11 | 22 | 33 | 28 | 5 |
| core/admin | 0 | 9 | 0 | 0 | 0 | 0 | 0 |
| core/chat | 15 | 21 | 5 | 10 | 15 | 13 | 2 |
| core/common | 20 | 46 | 10 | 10 | 20 | 20 | 2 |
| core/content | 2 | 48 | 0 | 2 | 2 | 2 | 0 |
| core/email | 4 | 4 | 3 | 1 | 4 | 4 | 0 |
| core/help | 13 | 16 | 0 | 12 | 13 | 10 | 2 |
| core/integrations | 7 | 10 | 1 | 6 | 7 | 6 | 1 |
| core/localization | 4 | 5 | 2 | 2 | 4 | 4 | 0 |
| core/media | 4 | 8 | 1 | 3 | 4 | 4 | 0 |
| core/notifications | 12 | 15 | 4 | 7 | 12 | 11 | 0 |
| core/operator | 18 | 18 | 1 | 4 | 12 | 4 | 1 |
| core/other | 21 | 273 | 2 | 13 | 21 | 7 | 8 |
| core/platform | 31 | 36 | 16 | 13 | 31 | 27 | 2 |
| entry | 10 | 20 | 4 | 0 | 10 | 4 | 0 |
| home | 3 | 18 | 3 | 0 | 3 | 3 | 0 |
| member | 8 | 0 | 0 | 0 | 8 | 0 | 0 |
| operator | 12 | 19 | 3 | 3 | 11 | 3 | 2 |
| profile | 14 | 34 | 5 | 9 | 14 | 11 | 3 |
| ui/components | 26 | 114 | 11 | 12 | 26 | 24 | 0 |
| ui/context | 20 | 83 | 2 | 16 | 19 | 14 | 3 |
| ui/converters | 7 | 65 | 1 | 6 | 7 | 7 | 1 |
| ui/index.ts | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| **Total** | 305 | 1133 | 85 | 159 | 284 | 210 | 36 |

## Remaining matches by area

These files contain product behavior, data or tests. The counts measure path overlap after review.

| Area | Product tests | Composition, data, styles and configuration | Total |
| --- | ---: | ---: | ---: |
| app | 2 | 2 | 4 |
| core/accounts | 4 | 1 | 5 |
| core/chat | 1 | 1 | 2 |
| core/common | 0 | 2 | 2 |
| core/help | 1 | 1 | 2 |
| core/integrations | 1 | 0 | 1 |
| core/operator | 0 | 1 | 1 |
| core/other | 0 | 8 | 8 |
| core/platform | 1 | 1 | 2 |
| operator | 0 | 2 | 2 |
| profile | 0 | 3 | 3 |
| ui/context | 1 | 2 | 3 |
| ui/converters | 1 | 0 | 1 |
| **Total** | 12 | 24 | 36 |

## Checkpoints

| Area | State | Evidence or next check |
| --- | --- | --- |
| Default application, global styles and test setup | Moved | Base partial compilation and 667 tests passed |
| Template | Verified locally | npm tarball, 7 tests including 2 new integration checks, 83 script and call checks, production build |
| Backend | Verified locally | 1,345 tests across 218 spec files, 104 Node checks, fifteen compiled application scripts, TypeScript verification and production build passed. |
| Components | All 10 groups verified | [Checkpoint 31](#checkpoint-31--components-review-complete) at `3536f4a` passed 295 specs across 54 files. Base and both clients consume the same unpublished `1.6.0-snapshot`. |
| Server-driven signaling E2E | Not verified | The server fixture was unavailable. The Node counts above cover independent tests only. |
| [Frontend assets (139.02)](#frontend-assets-and-mobile-packaging) | Verified locally | Both production and Pages builds passed. The template ships no profile images. Both apps install the same eight branding files from Base. |
| [Mobile packaging and template APK (139.03)](#msc-13903--standalone-angular-and-mobile-builds) | Verified | Both frontends built independently using the Base mobile package. |
| [Matrix builds (139.04)](#msc-13904--matrix-verification) | Verified | Local checks, GitHub Actions and GitLab CI passed. Production publication belongs to MSC-141. |
| [Final checks (139.05)](#msc-13905--browser-and-android-verification) | Verified locally | Both apps passed desktop and mobile browser checks and Android demo sign-in, permissions and direct APK updates. See the [1.6.0 phone check](releases/v1.6.0.md#android) for the deployed version. |
| [Dating Lite on Go (139.06)](#msc-13906--dating-lite-on-go) | Verified locally | Scheduling, matching, account and chat checks passed. The system welcome message now contributes to unread counts once. |

Local checkpoint 1 uses Base `4aeba86` and template `a564180`. The tarball SHA-1 is `f09744c5786bd8771ff57f10f6dde282da022b70`.

Local checkpoint 2 uses Base `f6be140`, template `78fa0fd`, backend frontend `a8f56b7a0` and CI `ae94e16` (71 checks passed). Both applications used the local Angular tarball with SHA-1 `b898c691240fefc0a2757ef470d86109438e7085`.

Local checkpoint 3 uses Base `bfb1f37`, template `e29a45e` and backend frontend `6035006f2`. The tarball SHA-1 is `65807402854da5aebe4958e7b2bc4cf059e130ee`.

The 19 paths include login, shared styles, calls, guide and request state, storage and contracts. Product publishing and affiliate fields extend the shared types. The separate public guide uses landing content in the backend and the default help service in the template. The dating-specific guide options moved to their own file outside the 115 paths.

Local checkpoint 4 uses Base `7670051`, template `5de33eb` and backend frontend `44d7749c1`. The tarball SHA-1 is `0ce8f2f38ea60910d449e6ced5d2b302e73a5586`.

Both clients use the same local, public HTTP and authenticated HTTP import logic. The backend adds service registrations, selects public popups and supplies workspace warmup. Operator email configuration and notification routes use the application’s existing adapters. Two new Base specs cover concurrent public entry loading and retry after a failed import.

Local checkpoint 5 uses Base `b81ba81`, template `eb15d60` and backend frontend `d2af89438`. The tarball SHA-1 is `38435f38e7a9f8517c220d3d581aba99aa1869cd`.

Nine original paths now use the shared notification center, row conversion, counter updates, local queries, role dispatch and seeding. Workspace actions, profile mapping and community counters remain in the backend. Its production TypeScript shrank by 1,715 lines since checkpoint 4. Two new specs verify that reading twice changes member attention once and that a late read response cannot update a different account. All 584 Base, 7 template and 1,823 backend tests passed alongside both production builds, the backend type check and 185 independent Node checks.

Local checkpoint 6 uses Base `8ed5291`, template `65a9a94` and backend frontend `47f1eb1e2`. Both lockfiles match the local tarball with SHA-1 `8e376305fd94eee9b72075270a49dabe2682862d`.

Eleven more original paths now use the shared document viewer, consent logic, revision conversion and help reader. The backend adds workspace selection, editing operations and language-specific content. Its production TypeScript shrank by 1,784 lines since checkpoint 5. The new workspace spec covers late editor responses, shared viewer state and retention of the website privacy policy. All 584 Base, 7 template and 1,824 backend specs passed, along with TypeScript, both production builds and the 185 independent Node checks. Angular reported the same initial totals as at checkpoint 4 (50.33 kB template, 321.02 kB backend) and the same backend warnings. These build totals exclude lazy requests.

Local checkpoint 7 uses Base `75fc372`, template `0fe566d` and backend frontend `cae16cb4e`. Both lockfiles match the local tarball with SHA-1 `1d05719be45573d0170e90f0d8562a9c9c26f7c2`.

Eleven more paths now use the shared profile, privacy and integration settings. The backend adds reporting, feedback, partner invitations and workspace navigation. Two new Base specs check MCP authorization for both applications. Two workspace specs cover privacy enforcement and reporting context. All 586 Base, 7 template and 1,826 backend specs passed, along with TypeScript, both production builds and the 185 independent Node checks.

Local checkpoint 8 uses Base `9bbf567`, template `755d660` and backend frontend `61f4b71f8`. Both lockfiles match the local tarball with SHA-1 `14d5bebd9a9a866b7a5226c9595e6decbb6b107c`.

Twenty-two more paths share chat mapping, emoji menus, demo sign-in, startup progress, deployment configuration, local data, profile headers and guide controls. The backend retains its event attachments, payments, workspace selection, setup launcher and extra startup stages. Production TypeScript in the backend shrank by 2,679 lines since checkpoint 7.

Compared with checkpoint 7, all 162 emoji items in each client and the backend’s 21 boot and five session stages matched. In both production manifests the demo selector, document viewer and Firebase login popup share a lazy chunk. Firebase authentication loads separately. The initial totals are 50.33 kB for the template and 320.97 kB for the backend.

All 589 Base, 7 template and 1,828 backend specs passed, along with TypeScript, both production builds and 187 independent Node checks. Nine additional scripts exercised the compiled backend frontend in isolation. Their fixtures now use the registered adapters, current attachment tables, popup-owned chat loading and existing workspace counters. The Park Court fixture runs inside its seeded voting window. These checks cover isolated behavior. Live server and device flows remain unverified.

Local checkpoint 9 uses Base `d234d69`, template `6883b4d` and backend frontend `b810cc20f`. Both lockfiles match the local tarball with SHA-1 `87e0f6d49ba989c688347726e7bcd48c44be9610`.

Fourteen paths now share chat transport and HTTP responses, media uploads, profile and contact records, integration settings, constants and user and operator contracts. Both clients use the same chat connection, message handling and reconnect logic. The backend adds event navigation, metrics, attachment types, voice clips, documents, partner data and payments. Its production TypeScript shrank by 2,650 lines since checkpoint 8. Two additional spec files account for the increase in total file count.

The before-and-after checks matched 135 HTTP chat conversion results per application, 11 media URLs and the fields and default values of new profiles (22 template fields and 34 backend fields). All 590 Base, 7 template and 1,831 backend specs passed, along with TypeScript, both production builds and 187 independent Node checks. The initial bundle sizes remained 50.33 kB for the template and 320.97 kB for the backend before compression. The client tests run with the local Angular package. There was no registry release, server-driven signaling test or native device test.

Local checkpoint 10 uses Base `596bb2a`, template `133d6c7` and backend frontend `f096a4177`. The two lockfiles pin the same local Base tarball with SHA-1 `cfee6335fadb037d59f811f2ae88a884ddad3d3f`.

Six original account paths now share profile state, repository lookups, location tracking, account actions and the HTTP and local adapters. Workspace code retains group identity, profile cloning, authenticated tracking, account extensions and offline lookup. Backend production TypeScript dropped by 1,236 more lines. Two new Base specs check timeout, rejection and cancellation through the logout flow. All 592 Base, 7 template and 1,831 backend specs passed, plus 187 independent Node checks, TypeScript, both production builds and the compiled runtime checks. Initial bundle sizes stayed at 50.33 kB and 320.97 kB.

Local checkpoint 11 uses Base `ba7b56d`, template `a015a24` and backend frontend `18f0511de`. The two lockfiles pin the local package with SHA-1 `73f07177bde046404d80b5426b06c48e06255a43`.

Six more paths share persistence, help seeding, consent, chat records, local conversations and chat counters. The two app-context helper files had different responsibilities. Backend profile helpers now share the same chat counter conversion as HTTP and local adapters, with a stricter numeric check for UI state. All 592 Base, 7 template and 1,832 backend specs passed, plus 187 independent Node checks, both builds, fourteen compiled scripts and the early call check. Two older Community scripts needed the current adapter registry, stored counters and fixtures. The version check now exercises an offer edit, consistent with the distinction between editor snapshots and lifecycle actions in `3a2f81245`.

### Checkpoint 12 · All 115 selected paths shared

Base `89bc7b1`, template `f9e924f`, backend frontend `ff18fb2ae` and CI `6c1346e`. Both locks match the [local npm package](../../../myscoutee-base/frontend/angular/README.md) with SHA-1 `867b3c79cb029980fce1c65a13db13daa2116466`. The package has not been published. On a clean machine, build and cache the matching tarball before installing the clients.

| Last batch | Paths | Shared implementation | Backend extension |
| --- | ---: | --- | --- |
| Startup and setup | 6 | Navigation, session restore, avatar handoff, setup switches and styles | Lazy side menu and payment overlays |
| Integration settings | 3 | One API/MCP popup, save, copy and close flow | Partner summary, client download, documentation, currency and revenue |
| Operator state | 1 | Deployment updates, TLS, configuration, validation and error handling | Registration, ownership, payment settings and revenue |

Both production builds and the backend TypeScript check passed. The initial bundles measured 50.33 kB for the template and 321.00 kB for the backend. The two apps agreed on package integrity and lazy entry boundaries. The setup guide and its English and Hungarian catalogs match all three template seed sets. Existing installations and the browser setup scenario were not run.

The Angular suites now run 624 Base, 7 template and 1,738 backend tests. Shared setup and push coverage runs in the owning package. The backend still tests its login integration, profile writes, projected partner controls and admin view. All 187 independent Node checks, fourteen compiled backend frontend checks and the early call signal case passed.

### Checkpoint 13 · Matching tests and product files

Base `db710e6`, template `47127ca` and backend frontend `7ba184c1f`. The two locks use the same local `1.6.0-angular` tarball, SHA-1 `8b09ee606db6f5441f99395ba8b1ff645fbee2ab`.

| Initial paths | Left in the backend at the same path | Decision |
| --- | ---: | --- |
| 42 specs | 13 | Move common cases to the owner. Keep client startup, routes, account hydration, local seeds and repositories, setup entry and notification projections. Narrow separate specs to workspace behavior such as group location writes, payment and operator registration. |
| 28 other files | 27 | Share the chat row. Keep the 3 app entry files, 5 operator and profile files, 3 transport maps, 3 popup and provider files, 7 seed files, 6 data, contract, export and documentation files. Shared concerns inside these files are reviewed separately. |

Compared both source histories for all 70 paths. The original profile controls in `db4efd341` and template `c035767` selected the same statuses. A single menu now provides the radio choices, current status, icon, palette and typed selection to both editors. Both clients use the same overlay initialization, translation, profile and branding providers. Workspace service aliases supply the product extensions.

Chat sender resolution, member counts, avatars and unread scoring match the original `f08324273` implementation. The workspace extends it for group context, support actions and system senders. Both clients use the same ordering filter type and operator deployment state. The product extends the latter with registry and payment data.

Local verification passed for 638 Base, 7 template and 1,375 backend Angular tests, 187 Node checks, TypeScript, both production builds and the compiled runtime checks. Initial bundles measured 50.33 kB and 320.97 kB. A device run and existing server data remain separate checks.

### Checkpoint 14 · Final review of the 40 paths

The history comparison covers all 244 original matches in both Git histories. The 40 paths below are the 13 tests and 27 other files left at checkpoint 13. Three paths left the backend (`shared/core/README.md`, `app.html` and `app-startup.spec.ts`). Base absorbed the operator page template and the popup group file into their shared owners.

| Reviewed group | Files | Shared code and reason for keeping product code |
| --- | ---: | --- |
| Core README, application configuration, HTML and routes | 4 | Base initializes the app, restores the session, registers common interceptors, mounts the shell and builds document routes. The workspace adds its landing preload, route guards, setup and payment overlays. The role and redirect cases follow `3978a61`, `0cc3f30`, `2157c20` and `2d555af`. |
| Operator page and profile editor | 5 | One operator home hosts the workspace leaderboard. One editor body hosts profile form fields and actions. The workspace retains Lite, affiliate, calendar, experience and image features. |
| HTTP, HTTP entry and local transport maps | 3 | Share the common bindings. Keep the workspace's landing, payment, help, media and registry adapters. The entry group loads independently from the full workspace. |
| Static data, activity contracts and two export lists | 4 | Share integration options, colors and the activity filter. The product supplies its own catalog, domain types and exports. Template `4246faf` describes the example list. Product `d9e2a1c` preserves stored profile values. |
| Help builder, deployment configuration, guide fields and role notifications | 4 | Share document labels, language resolution, persistence and notification delivery. Keep deployment identity and guide IDs tied to the actual controls. The workspace added the setup launcher in `d937673` and role events in `dd84427`. Template `c035767` has the member menu and the operator release notice. |
| User and chat seeding, demo bootstrap and operator entity | 4 | Share user merging, message upserts, attachments, counters, concurrent seed preparation, retry and update state. Keep product account migrations, events, group data, registry fields and separate role stages from `70206d3` and `92f658a`. |
| Popup loading, grouping and UI providers | 3 | One startup manifest builder and four shared lazy imports. Preserve product-only dialogs and service bindings. Both Angular upgrades (`70206d3` and `fb6f968`) group public dialogs, with a template-specific profile host in `2d555af`. |
| Startup, configuration and routing specs | 3 | Run shared startup cases in Base. Retain product landing, profile, conflicting-role and rejected-navigation checks. |
| Base, HTTP and local account service specs, user, chat and integration repository specs | 6 | Keep group and partition isolation, workspace profile writes, contacts, events, campaigns and affiliate payments. Common account actions and API behavior run in Base. |
| Static data, help query, setup and notification conversion specs | 4 | Retain translated workspace catalogs, legacy records, setup from the product entry page, notification destinations and counters. Base owns the shared revision rules and permission checks. |
| **Total** | **40** | **35 retained paths, 0 awaiting review** |

The earlier `operator-page.component.scss` path reappears in the backend because the leaderboard styling now lives with the leaderboard instead of shipping in Base. Both pages use the same frame and home component. The default page retains its two-action layout. This is the one additional physical match in the 115-file group.

The different-name comparison found 26 matching HTTP methods across operator updates and configuration. Base now owns these, their wire types, local equivalents, configuration controls, update actions, progress display and formatting. The workspace adds registration, payment fields and audit entries. The template loads the cached update on opening its popup. The product reads the snapshot preloaded by its page. The shared consent service also checks the active privacy revision for the workspace side menu.

Base `32d0c51`, template `0d5f8c7` and backend frontend `099b6ef92`. The two lockfiles pin the same local `1.6.0-angular` package, SHA-1 `6e19edd4a78d8e42029da013d338b38f946e6ae2`. The package remains unpublished. [Build and cache the tarball](../../../myscoutee-base/frontend/angular/README.md) before installing from a clean checkout.

| Verification | Result |
| --- | --- |
| Angular | 667 Base, 7 template and 1,345 workspace tests passed across 290 files. |
| Build and startup | Base partial compilation, backend TypeScript, both production builds and the backend local build passed. Initial bundles measured 50.33 kB for the template and 320.96 kB for the workspace. Both manifests kept the entry dialogs lazy and the authentication SDK separate. |
| Script checks | 83 template and 104 backend Node checks, fourteen compiled backend checks and the early call signal case passed. |
| Remaining checks | Live server signaling, installed data, headless web flows and native device checks remain separate. |

## Review of behavior across revisions

The original 115-path count tracks code ownership. Record the evidence for behavioral decisions independently, including older extractions. Use historical paths in `myscoutee-frontend` and `myscoutee-template-frontend` before the move into Base.

| Area | Evidence | Decision and verification |
| --- | --- | --- |
| Firebase sign-in | Template `c035767` retained explicit reloads. Backend `d93767364` removed the redundant account lookups after SDK initialization and email sign-in. | Both clients now use the SDK result. The shared suite covers verification, native credentials, repeated restores, stale profiles and initialization failures. |
| Permission controls | MSC-124 `d93767364` introduced immediate writes per switch. [MSC-125 release notes](releases/v1.4.4.md) confirm removal of Update. Template `2d555af` adopted saved coordinates but kept the button. | One implementation. Tested notification-only writes, login gating, feedback, timer cancellation and saved coordinates. Updated guide content and the template E2E selectors. |
| Local help hydration | Backend `f8d4094a0` and `96ea22af1` merge in-memory consents before publishing the hydrated tables. Template `6dbc52d` had the helper without the call. | Shared merge. A delayed IndexedDB test retains both saved and in-memory consent and guide records. |
| Local integration settings | The product added tokens in `a83a66288` and access packs in `00f19ffdf`. Template `c035767` already excluded tokens from profile data. | Both mappers now exclude tokens and access rights. Tests retain the stored records through a profile edit and prevent restoring revoked tokens through an older copy. |
| Demo location | [MSC-124](releases/v1.4.3.md) protects demo coordinates. Template `c035767` predates the fix. | Shared eligibility checks use the sample coordinates only. The visitor's permission watch runs only in an authenticated session. Explicit saves in settings remain possible. |
| Entry and avatar progress | [MSC-125](releases/v1.4.4.md) and `2f1ac97f6` added the HTTP handoff. | Shared navigation retains the selector until activation. Tested local and HTTP entry and cancellation. |
| Bootstrap captions | MSC-126 `d9e2a1c84` added the translated fallback. Template `4246faf` omitted that key. | One progress service. The workspace supplies the extra stages. Both applications have the English and Hungarian key. |
| Operator | `dbccab5c6` cleared TLS test feedback on close. `92cd7e65d` implements payment registration. | Both clients clear test feedback on close. Payment validation and credential handling stay with the payment service. |
| Role-specific integrations | `bdff0ab4f` and `621c8978d` added partner features and access packs. The [template source inventory](../../../myscoutee-template/config/upstream-sources.json) excludes partner content. | Both clients mount the same popup on demand. The backend projects partner content. Specs cover the member and admin cases. |
| Product features | `96ea22af1` introduced Work and Community, `e752728c9` includes group isolation and `cb1ef19ab` changed profile switching. The original template inventory omits those domains. | Retained workspace account lookup, community counters, event attachments and reporting. The notification and chat tests exercise the common flow and workspace extensions. |

## Component configuration review

**139.01 completed.** The review covered all ten groups in `myscoutee-components`. This inventory is separate from the file counts above. At `99c7aa8`, `src/lib` contains 39 component files in 14 directories and 40 spec files. The review included all six `src/*-api.ts` entry points, their callers and the supporting code below.

The local components checkpoint `99c7aa8` combined form path lookup, menu placement, card actions and confirmation options. All 234 specs passed. At that checkpoint both clients consumed the published 1.5.1 package.

### Card actions and placement

Checkpoint 16 uses components `d05cce1`, Base `f5ba665`, template `6b3eef3` and backend frontend `f52cd5364`. All 239 package, 667 Base, 7 template and 1,345 backend frontend specs passed. Both production builds, 187 Node checks, 14 compiled checks, the early signaling case and lazy startup checks passed.

For a fresh local build, first run `npm ci`, `npm run build` and `npm run prepare:release` in the components checkout. Pack the resulting `dist` directory with `npm pack --ignore-scripts` from inside it. Add the tarball to the local npm cache, then [build and cache Base](../../../myscoutee-base/frontend/angular/README.md) before installing the clients. The unpublished components `1.6.0-snapshot` and Base `1.6.0-angular` SHA-1 values are `956f4c6884b608d0a4c1d1025f943ba4ac14649e` and `ef997b44b5ba2fb74a952e90431cc1683d2a7b46`. All three locks agree on components and both app locks agree on Base.

| Production output | Checkpoint 15 JS and CSS bytes | Checkpoint 16 JS and CSS bytes | Change | Initial bundle |
| --- | ---: | ---: | ---: | ---: |
| Backend frontend | 15,017,811 | 14,998,976 | −18,835 | 320.96 kB |
| Template | 3,381,871 | 3,372,758 | −9,113 | 50.33 kB |

Counts include every top-level JS and CSS file in the production directory, including lazy chunks and the service worker. Both builds used their respective local components package. Initial sizes remained unchanged. These measurements do not measure render time.

The original card panel in `6128bf11b` had to keep buttons alive between pointer down and click. `e8aab6ef1` introduced external requests and `edbaf0865` added detached triggers. The list introduced its own scoped outlet in `0af8d8655`. Some application popups still owned another outlet. The template already used a list for notification actions in `c035767`.

| History | Behavior to preserve | Result |
| --- | --- | --- |
| Frontend `92cd7e65d` | Payment actions above nested popups and below confirmation dialogs | The payment card uses the same list trigger as other cards. Expired and reconnect buttons still expose their status. |
| Frontend `96ea22af1`, components `65f5283` | Use popup width and viewport height. Track the button while the list scrolls. | At 380 px the old panel was 448 px wide and crossed the right edge by 76 px. Chrome now measures 364 px, with 8 px on each side. Scrolling the card by 50 px moves the panel by 50 px. |
| Frontend `66dd0ef91` and `96ea22af1` | Rating pagination remains usable independently of transient actions. | One action outlet per list. The persistent rating bar has its own controlled outlet only when configured. |
| Frontend `54f232e55` and `3ca823437` | Preserve event, idea, asset, resource and photo actions, including the selected photo. | Six popup-level outlets removed. Selection flows through the containing list. Separate overlays and footer actions still emit card events. |

Chrome exercised real packaged popup, list and card components in isolation with multiple rows at 1280 and 390 px. The five cases cover desktop, mobile, narrow popup, changing rows, pointer down and click, keyboard open and Escape. The package checks the 760/761 px boundary. The full application and native checks remain in 139.05.

### Menu groups and form selections

History explains the duplicate inputs. In `myscoutee-frontend`, `26ab0b05b` added groups while keeping the old field. The reader in `87da35280` accepted either spelling. The form trigger acquired its own traversal in `9609bd655`. The template (`c035767`) still used the older field. Components inherited both paths in `7c6fd78`.

Grouped content now uses `model.groups` throughout. The member menu, admin menus, activity filters, side menu, tournament actions, community votes and chat controls use that field. Ungrouped actions use `items`. Menu selection and the form summary use `model.valueKey` for object identity. Grouped actions retain their palette and live labels, and repeated references count once.

Checkpoint 15 uses components `33cdc36`, Base `fa4bef6`, template `269877b` and backend frontend `ea658ab08`. Both locks use the same local Base tarball, SHA-1 `0abdf07164faa2fcee2a6146b50449584fc7ff38`. [Build and cache it](../../../myscoutee-base/frontend/angular/README.md) before an offline installation. Neither package was published.

All 239 library specs passed. The packed components passed nine public type checks, 667 Base specs, 7 template specs, 1,345 backend frontend specs, 14 compiled application checks and the early call signal case. The compiled checks used the versioned server JSON fixtures. With published components 1.5.1, the template passed 7 specs, the backend passed 86 targeted specs and the two apps passed 187 independent Node tests. Both package combinations passed production builds, lazy startup and authentication chunk checks.

The Angular template parser found these static call sites at checkpoint 6. The scan covers external HTML and literal inline component templates in the three `src/app` trees and the library's `src/lib`. Specs are excluded. Counts refer to element occurrences. Dynamic configuration objects and the values supplied at runtime still require review.

| Source | Templates | `app-menu` | Both `items` and `model` | `app-smart-list` | `loadPage` | `loaders` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Base | 23 | 37 | 21 | 6 | 6 | 0 |
| Template | 1 | 0 | 0 | 1 | 1 | 0 |
| Backend frontend | 108 | 84 | 11 | 53 | 51 | 2 |
| Components | 39 | 22 | 11 | 1 | 1 | 0 |
| **Total** | **171** | **143** | **43** | **61** | **59** | **2** |

The Base entry page keeps action sizing and the live Explore action in one menu configuration. The backend event members popup and asset member picker migrated from loader maps to `loadPage`.

| Area under `src/lib` | State | Evidence |
| --- | --- | --- |
| `menu`, `popup`, `floating-launcher` | Verified | The only grouped menu input is `model.groups`. Popups, dispatch and FormFlow share option resolution. Guide IDs, counters and selection use one traversal. List and popup actions use one outlet per scope. The viewport check is shared. Local and outlet buttons inherit one trigger presentation. A drag position enables long press on launchers. |
| `form/flow` and `foundation/forms` | Verified | Required counts, readiness, navigation and save use one view. Edits refresh related paths and custom controls. Header toggles, action menus, linked fields, date defaults, loading, saving and delayed scrolling passed. |
| `date-input`, `foundation/date` and form date controls | Verified | FormFlow and popup controls use the date model. See [date fields and menu animation](#date-fields-and-menu-animation) for the migrated callers, precision, bounds and tests. |
| `form/inputs` | Verified | See [form and list checks](#form-and-list-checks). Slot schedules preserve explicit read-only state. Route editing uses the value accessor for disabled state. Link actions and route drafts update on changes. Map actions use one set of stops. |
| `smart-list` and `foundation/list` | Verified | All 64 lists use `loadPage` and place live filters, grouping, sorting and view selection in `query`. Presentation changes keep the current request. The mode controls the page size. The calendar card owns the weekday and hour defaults. |
| `smart-list/card` | Verified | All action menus use the scoped outlet. Image cards take one card and share menu configuration with text cards. Text cards accept badge, status and selection models. Rating badges use one action. Payment menu visibility follows the available actions. |
| `dialog`, `prompt` and `stores/overlay` | Verified | One dialog binding selects the local callbacks. Only the global host uses store callbacks. The guide determines visibility from the placed card. The prompt takes a nullable model. Local specs cover busy, error, close, focus and navigation. |
| `image-carousel`, `image-gallery`, `stores/media` and `foundation/media` | Verified | The gallery and carousel share one presentation setting. Cover replacement, editing, read-only details and upload identity are verified. Compact single slots follow the available space and keep their aspect ratio even with no parent height. |
| `accordion`, `copy-link`, `deployment-brand` and `indicator` | Verified | The list owns the shared outlet with and without a row icon. Branding uses the live provider. Clipboard feedback follows the enabled value. Progress uses a single 0–100 SVG scale. |
| `directives`, `pipes`, `scheduler` and remaining `foundation` utilities | Verified | Specs cover translation changes, counter limits, lazy images, visibility, polling and task scheduling. The visibility directive ignores queued callbacks from replaced observers. List and menu sliders use the same progress bounds. |

The checkpoints below record decisions and client checks. The [rendering review](#msc-14205--rendering-review) records the app-specific template measurements.

### Styles across all component groups

Checkpoint 17 uses components `cca201e`, Base `ee60794`, template `db75e87` and backend frontend `63f28a1d7`. All 2,258 Angular specs, both production builds, 187 Node checks, 14 compiled checks, early signaling and lazy startup checks passed.

| Source | SCSS files | Lines at 16 | Lines at 17 | Files using `::ng-deep` at 17 |
| --- | ---: | ---: | ---: | ---: |
| Components | 46 | 19,713 | 19,713 | 8 |
| Base | 34 | 4,892 | 4,950 | 3 |
| Template | 1 | 15 | 15 | 0 |
| Backend frontend | 83 | 34,399 | 30,190 | 19 |

The scan includes indented blocks inside mixins in both revisions. It counts matching single-line selectors starting with a class, pseudo-class or ID and identical declarations with at least three semicolons. Blocks containing nested rules are excluded. Repeated pairs across files fell from 258 to 61. The Base and backend subset fell from 124 to 13. Review the remaining pairs in their media, cascade and markup context.

| Evidence | Decision | Check |
| --- | --- | --- |
| Template frontend `fb6f968`, `4665561`, backend frontend `edbaf0865`, `592d15506`, `6128bf11b` | Base supplies chat, navigation and operator configuration styles. Ticket code and scanner share the backend identity styles. | Identical compiled CSS for all eight consumers, including rule order. |
| Backend frontend `6128bf11b`, `54f232e55`, `2b12f1905`, `592d15506`, `bfb6a32b9` | Removed styles for markup moved into children or retired in home, resources, event editors, activities, reports and profile. | 379 rules removed in seven parents. No new compiled rules in those parents. Chrome compared nine elements in each of the compiled filter and asset popups at 1280 and 390 px, including their first and settled dimensions. |
| Backend frontend `edbaf0865`, `794570847`, `96ea22af1` | Use the same placement for host and panel. The compiled check mounts the actual controlled outlet. | In Chrome the number of popup bounds reads per opening fell from 7 to 1 for payment and 11 to 1 for info. A 50 px scroll took 6 reads in both cases, previously 48 and 75. These counts measure DOM reads only. |

| Production JS and CSS | Checkpoint 16 bytes | Checkpoint 17 bytes | Change | Initial bundle |
| --- | ---: | ---: | ---: | ---: |
| Backend frontend | 14,998,976 | 14,929,298 | −69,678 | 320.96 kB |
| Template | 3,372,758 | 3,371,788 | −970 | 50.33 kB |

Both revisions placed the menu correctly at 760 and 761 px. Frame sampling found that switching between the two layouts restarted the entry animation and briefly hid an already open panel. Checkpoint 18 fixed the restart.

### Date fields and menu animation

Checkpoint 18 uses components `e04d472`, Base `f52ba69`, template `c617ab6` and backend frontend `a3f4eb012`. All 243 components, 667 Base, 7 template and 1,345 backend specs passed, along with both production builds, the 187 Node checks, 14 compiled checks, early signaling and lazy startup checks.

| Evidence | Decision | Verification |
| --- | --- | --- |
| Frontend `9609bd655` moved the date badge into the input. The profile converter still passed the previous form option. | Use `config.model.meta`. The date, location and link controls share one model reader. | Real profile configuration in compiled Angular at 390 and 1280 px. The initial date and sign appear together. Editing on blur changes both and preserves the independent time value. |
| Frontend `794570847` added a second way to enable time. The deadline and job editor callers repeated existing settings. | `precision` selects date or minute for input and output. `mode: 'time'` remains the clock field. `timeOpenOnClick` controls opening only. Date and time formatting now share the local calendar and clock functions. | Four additional local specs cover metadata, time labels, minute and second formats, range bounds and emitted values. Existing popup tests exercise header and both toolbar positions. |
| Frontend `edbaf0865`, `87da35280` and components `608158d` used distinct animation names. | One animation with the original transforms and durations. An open menu keeps its timeline across layout changes. | In Chrome the earlier panel disappeared for one or two samples on each crossover. All 457 samples across five cases after first visibility were visible, with one panel, correct layout and no opacity restart. The largest sample gap was 44.2 ms. |

The production JS and CSS totals are 14,927,328 bytes for backend and 3,370,420 for template, down 1,970 and 1,368 from checkpoint 17. Initial bundles remain 320.96 kB and 50.33 kB. Components now have 19,694 SCSS lines. The repeated rule counts are unchanged.

### Mobile layout and row menus

Checkpoint 19 uses components `48f0150`, Base `4f85b77`, template `61e49a6` and backend frontend `700a10606`. The four Angular suites passed 245, 667, 7 and 1,345 specs respectively. Both production builds, the 187 Node checks, 14 compiled checks, early signaling, public types and startup budgets passed.

Use desktop defaults and `@include ui.mobile` for overrides. In Angular use `isMobileViewport()` for a width check or `MOBILE_VIEWPORT_QUERY` for a media listener. The package checks that the Sass and TypeScript queries agree. Run `node tests/e2e/functional/ui/audit-media-breakpoints.mjs` to check the application and its standalone assets. Container queries still measure available space, for example inside a timeline card.

| History | Result | Check |
| --- | --- | --- |
| Frontend `bfb6a32b9`, `9609bd655` and `db4efd341`, template `c035767`, components `3653a11` | All viewport selectors use a single direction through 760 CSS pixels. Remove the configurable menu breakpoint and the desktop menu class. Share mobile operator styles in Base and the media editor styles across three backend forms. | AOT styles in Chrome matched the earlier header, volume, popup, event list and card layout measurements at nine viewport steps. |
| Frontend `644556943`, `2b12f1905` and `3c152e6ec` | A row emits a menu request with the card identity. Text cards use the same scoped dispatcher as image cards. Action buttons stay in place on hover. | Twelve row and text card cases with 36 items per list at 390, 760, 761, 820, 900 and 1280 px. Switching rows, selection, keyboard dismissal, narrow popup placement and scrolling passed. |
| Frontend `3ca823437`, `cb1ef19ab`, `54f232e55` and `2195041de` | The carousel uses one slot per mobile page and four per desktop page. Slideshows still show one image. The standalone admin canvas uses its panel query for badge size and minimum camera distances. | Carousel slot counts verified on resize. The canvas rendered in Chrome with a local two-member fixture through nine viewport steps. |

A queued callback briefly saw a new viewport width with the old menu class. A second measurement sampled after layout and before paint. Across 1,385 samples of the four card menus, no panel disappeared, restarted its fade or showed the wrong layout. The longest interval was 30.4 ms. These isolated Chrome checks cover the changed surfaces. Full user journeys remain in 139.05.

| Production JS and CSS | Checkpoint 18 bytes | Checkpoint 19 bytes | Change | Initial bundle |
| --- | ---: | ---: | ---: | ---: |
| Backend frontend | 14,927,328 | 14,919,883 | −7,445 | 320.96 kB |
| Template | 3,370,420 | 3,364,591 | −5,829 | 50.33 kB |

### List queries and card menus

Checkpoint 20 uses components `4a40dcf`, Base `02b48ad`, template `b004ab3` and backend frontend `674be13b4`. All 248, 667, 7 and 1,345 Angular specs passed, along with both production builds, 187 Node checks, 14 compiled checks, early signaling, public types and startup budgets.

| History | Result | Check |
| --- | --- | --- |
| Frontend `6128bf11b`, `e8aab6ef1`, `2b12f1905`, template `c035767` and components `7c6fd78` | All 64 list bindings supply one loader. Remove the per-view map, view loader override and separate query inputs. Keep the static default view when the live query omits a selection. | Chrome at 390, 760, 761 and 1280 px switched from day to distance, week, month and back to day. Checked filters, page restart and calendar ranges. |
| Frontend `bfb6a32b9`, `644556943`, `cd7208e20`, `96ea22af1` and components `3653a11` | Move the image card's 13 inputs into `card`. Resolve the image once per changed input. Text cards use the same menu model. Keep media actions distinct from menu selection. | Twelve image and text card cases with 36 rows across six widths. Chrome checked the selected row, keyboard, media actions and popup position. All 690 samples before paint kept the correct menu layout. The longest interval was 28.8 ms. |

Production JS and CSS fell by 4,808 bytes to 14,915,075 in backend and by 3,455 bytes to 3,361,136 in template. Initial bundles stayed at 320.96 kB and 50.33 kB. Compiled layout, card styles, date editing and asset popup checks passed in Chrome.

### List presentation and pagination

Checkpoint 21 uses components `5641abe`, Base `d40b1ee`, template `d698cd2` and backend frontend `42a2af353`. Angular suites passed 250, 667, 7 and 1,345 specs. Both production builds, the 187 Node checks, 14 compiled checks, group snapping, early signaling, public types and startup budgets passed.

| History | Result | Check |
| --- | --- | --- |
| Frontend `54f232e55`, `558a7beb0`, `6128bf11b` and components `7c6fd78` | Keep `[presentation]` as the only fullscreen switch. Remove seven redundant settings, 24 explicit no-snap defaults, 16 stack defaults, four empty footer heights and four default scroll configurations. | Chrome switched to fullscreen and back at 390, 760, 761 and 1280 px. No extra request and no missing row in 120 samples, at most 17 ms apart within each mode. |
| Frontend `d9e2a1c84`, `f08324273`, template `4246faf` and `c035767` | Nine view arrays repeated modes and unused display text. Four lists need distinct sizes by mode. The rest keep a fixed page size. Every caller used a single initial request. Keep the first page size, mobile cap and sorting defaults. | Specs cover five view keys. Chrome verified six items per mobile request, 40 on the desktop first page, 14 in a week and 42 in a month with the availability settings. |

Production JS and CSS totaled 14,912,440 bytes in backend and 3,359,941 in template, down 2,635 and 1,195 bytes. Initial bundles stayed at 320.96 kB and 50.33 kB.

### Calendar and gallery controls

Checkpoint 22 uses components `195e5d4`, Base `9c397ec`, template `e17c7fb` and backend frontend `a1519cff9`. Angular suites passed 253, 667, 7 and 1,345 specs. Both production builds, the 187 Node checks, 14 compiled checks, early signaling, public types and startup budgets passed.

| History | Result | Check |
| --- | --- | --- |
| Frontend `9609bd655`, `2b12f1905`, `644556943`, template `c035767` and components `7c6fd78` | The single page card selector covers calendar and timeline. Weekday labels and hours are computed when the model changes. Remove five copies of the defaults. | Chrome checked seven day labels in both modes and the 24 hour rows at 390, 760, 761 and 1280 px. |
| Frontend `bdff0ab4f`, `3ca823437`, `66dd0ef91` and `cb1ef19ab` | One presentation controls slots, gallery cover, editor and slideshow. Supply the entire image array and one capacity. Ignore uploads completed after changing owner or entity. | The original and current packages showed identical counter geometry for 0, 3 and 5 images at all four widths in the fixed-height form. Replacing the cover retained both other images. Editing, read-only opening and navigation passed with a local upload stub. |

The standalone width-only case collapsed on both versions. Checkpoint 23 tracks the sizing correction. Production JS and CSS totaled 14,911,086 bytes in backend and 3,359,155 in template, down 1,354 and 786 bytes.

### Compact images

Checkpoint 23 uses components `b1f80aa`, Base `77fecd4`, template `d2dad92` and backend frontend `33210212a`. Angular suites passed 254, 667, 7 and 1,345 specs. Both production builds, the 187 Node checks, 14 compiled checks, early signaling, public types and startup budgets passed.

Use `presentation="compact"` for logos and compact sets. A single slot sizes itself. Gallery covers share this rule. The image presentation type is in the existing core media entry so that the lazy editor can consume it without a circular import. The clients no longer need to coordinate `compact` and `autoSize`.

| Evidence | Chrome measurements with isolated host layouts |
| --- | --- |
| Components `7c6fd78` and template `c035767` | A standalone cover with only a width collapsed to 2 × 2 px on both earlier packages. At 390 px the corrected image was 359 × 205 px and the counter stayed inside the image. |
| Frontend `644556943`, `458f6a8d5` and `bd5a9bae6` | Respect the event editor's mobile 16∶9 ratio. The desktop event field, fixed-height form, operator logo and eight-slot help editor matched their previous dimensions. |

Across 390, 760, 761 and 1280 px, 232 samples of the four layouts stayed stable. The longest interval was 20.8 ms. Production JS and CSS totaled 14,909,368 bytes in backend and 3,357,346 in template, down 1,718 and 1,809 bytes. The initial bundles remained at 320.96 kB and 50.33 kB.

### Accordion actions and branding

Checkpoint 24 uses components `97407ba`, Base `d48d68e`, template `8434268` and backend frontend `243af940b`. Angular suites passed 258, 667, 7 and 1,345 specs. Both production builds, 187 Node checks, fourteen compiled checks, early signaling and both startup checks passed.

| History | Result |
| --- | --- |
| Frontend `ea658ab08`, `e2b06dd5e`, `794570847`, `67293eeda` and components `7c6fd78` | Tournament group actions use one SmartList outlet. Keep the guide IDs and the stage and group identity on the selected action. Badges use the item list and label size belongs to the accordion. The caller owns expansion. |
| Frontend `6035006f2`, `3a2f81245`, template `c035767` and components `608158d` | Logos and headers read the same live `UI_BRANDING` provider. The deployment service supplies the workspace name and logo. The accessible label can still describe a different action. |

In Chrome, 36 rows with group icons used one outlet at 390, 760, 761, 820, 900 and 1280 px. The desktop menu followed the trigger by 50 px on scroll. Enter opened the menu and Escape closed it without expanding the row. The original handler swallowed Escape. Both package entry points passed these cases. A separate row without a leading icon still placed the action in the middle on mobile.

Production JS and CSS totaled 14,907,348 bytes in backend and 3,355,933 in template. Initial bundles remained at 320.96 kB and 50.33 kB.

### Progress, local confirmations and copy feedback

Checkpoint 25 uses components `bacfefc`, Base `5d097bb`, template `f4361b1` and backend frontend `2b51e43ce`. Angular suites passed 260, 667, 7 and 1,345 specs. Both production builds, 187 Node checks, fourteen compiled checks, early signaling and both startup checks passed.

| History | Result |
| --- | --- |
| Frontend `54f232e55`, `2b12f1905` and components `7c6fd78` | The title fills the space between optional icons and the controls. Both variants passed the six-width accordion checks. |
| Frontend `27595314a`, `87da35280`, `644556943`, `458f6a8d5` and template `c035767` | The original animation uses a path length of 100. Passing 112 to the notification and two admin confirmations made the animation start 12% filled. All indicators now use the same path length. Giving a bar or load ring an explicit position selects controlled progress. |
| Components `3653a11`, frontend `0cc3f30c5` and template `2d555af` | The single global host uses the store. A local host supplies its dialog or null. Closing a local dialog cannot activate a pending store callback. The asset confirmation and guide launcher no longer set a second flag. |
| Frontend `cae16cb4e`, `ff18fb2ae` and template `c035767` | Keep the integration and affiliate labels. Reset copy feedback when the link changes or copying is disabled. Ignore a late failure for the previous value. |

Chrome measured progress at 0, 50 and 100% in confirmations. A resumed operation still showed 40, 70 and 100%. Across 390, 760, 761 and 1280 px all 106 frame samples kept one visible dialog and progress path. The longest interval was 39.6 ms. Busy Escape, cancel and confirm were checked separately. Production JS and CSS totaled 14,904,169 bytes in backend and 3,354,236 in template. Initial bundles measured 320.97 kB and 50.33 kB.

### Menu buttons, cards and guide visibility

Checkpoint 26 uses components `40e79c1`, Base `0456544`, template `fce0784` and backend frontend `5860fced4`. Angular suites passed 263, 667, 7 and 1,345 specs. Both production builds, 187 Node checks, fourteen compiled checks, early signaling and both startup checks passed.

| History | Result |
| --- | --- |
| Frontend `bfb6a32b9`, `458f6a8d5` and components `7c6fd78` | Both menu buttons now inherit their inputs, icon, labels, counters, palette and fallback behavior. The form value still controls local selection. The outlet owns list actions. The floating launcher retains its 350 ms long press. |
| Frontend `644556943`, `92cd7e65d` and `0af8d8655` | Three text-card inputs replace 19 settings. Pair and single ratings share one badge decision. The payment preview supplies no actions. |
| Frontend `e65e4086d`, `6035006f2`, template `fb6f968` and components `3653a11` | Setup replaced the install prompt in the apps. The standalone prompt remains available. A guide reports visibility after placement and handles Escape without requiring the caller to pass that flag back. |

The old guide ignored Escape in an isolated host after reporting that it was visible. The same test passed at 390, 760, 761 and 1280 px with 136 stable frame samples. A separate 691 samples of text and image menus found no missing panel, fade or layout change. Production JS and CSS totaled 14,897,528 bytes in backend and 3,348,184 in template.

At checkpoint 26 Chrome rendered 15 checkout rows. Twenty unchanged checks skipped price and menu work. A single selection still called the amount calculation 27 times, the capacity label 15 times and menu construction 13 times.

### Calls during Angular view checks

Checkpoint 27 uses Components `6d30ba5`, Base `1b7662e`, template `1a62e82` and backend frontend `05c0c8669`. All 264, 667, 7 and 1,345 specs passed respectively. Both production builds, 187 Node checks, the 14 compiled checks, early signaling, package integrity and startup checks passed. The two clients used the same local packages.

| Scope | Before sharing | Checkpoint 26 | Checkpoint 27 |
| --- | ---: | ---: | ---: |
| Components HTML and inline templates | 1,271 | 1,165 | 1,101 |
| Backend frontend | 2,320 | 1,943 | 1,899 |
| Template | 569 | 2 | 2 |
| Base Angular | 0 | 584 | 575 |
| Total call sites | 4,160 | 3,694 | 3,577 |

The Angular template parser covered all 130 external and 38 inline templates at this checkpoint. The counts include signal reads, built-in string operations and track expressions. They exclude events and host bindings. The original template and backend shared code, so removing one copy also lowers the total. These counts describe the source, not runtime work.

The eight configurations were checkout, the basket, the subevent timeline, the community board, recurring slots and three queries for landing, chat and showcase. The wider review also covered popup and form menus, badge and image preparation, profile support, operator inputs and the guide. The operator date formatter replaced existing calls to `formatDate`. Live input data and translations must stay current.

Headless Chrome rendered a list of 150 checkout cards using the two local AOT builds. Each run warmed up for 15 cycles and measured 45. Two runs per version and viewport used alternating order. A cycle selects a slot, adds and removes a shared option, then removes the slot. The results include synchronous Angular updates to the DOM. They exclude paint, native WebView and network time.

| Median duration in ms | 1280 px before | 1280 px after | 390 px before | 390 px after |
| --- | ---: | ---: | ---: | ---: |
| One selection | 1.425 | 0.245 | 1.447 | 0.250 |
| Shared option | 1.345 | 1.305 | 1.388 | 1.345 |
| Four operations | 5.680 | 3.162 | 5.695 | 3.312 |

Selecting one of 15 slots reduced price, capacity label and menu work from 27, 15 and 13 calls to one each. Shared capacity still affects other rows. The larger list retained the same prices, labels and selection states. Checkpoint 31 covers the older calls in Components.

### Form and list checks

Checkpoint 28 uses Components `3d06413`, Base `b197d8e`, template `0b1dc17` and backend frontend `4fffeed38`. All 271, 667, 7 and 1,345 specs passed respectively. Both production builds, 187 Node tests, 14 compiled browser checks, early signaling, startup boundaries and the 760 px audit passed. The two apps used the same locally packed snapshot. Initial bundle sizes held at 320.97 and 50.33 kB. Combined JS and CSS fell by 4,897 and 5,304 bytes respectively.

| Change | Evidence |
| --- | --- |
| Cards and accordion | Image, info, text and single-row display values are prepared on input changes. The accordion reads selection and expansion from the item. |
| FormFlow | Twenty forced checks on a 20-field form read no unchanged text values. A keystroke read one. Nested bindings update matching controls across pages while keeping sibling references. Save tracks edits, external writes, disabled and saving states. |
| Schedule and route | The slot value accessor in Components `608158d` could overwrite explicit read-only access. The route renderer also forwarded the same disabled flag three times. The control now receives it from the directive through its value accessor. Read-only map access remains available. |
| SmartList | The list prepares row contexts, actions and anchors together. A 150-row spec checks reference reuse, live selection mode, image visibility, replacement data and cursor changes. |
| Indicator | Frontend `54f232e55` measured the host with ResizeObserver. `96ea22af1` hid the ring until its first valid size. `f08324273` moved the component into the package. The 34 direct backend uses, 11 Base uses and 18 library uses share this implementation. |

The template parser counted 705 calls in Components, down from 1,101 at checkpoint 27. This includes signal reads and excludes events. The other three sources were unchanged. Use these counts to locate repeated work. Timings below measure specific interactions.

Headless Chrome ran isolated local AOT builds at checkpoints 26 and 28 with 150 checkout cards. Scroll tests used two runs per version and width in alternating order. Each run covered 3,000 px down and back, produced 240 scroll events and reached every sampled position. The script time is the mean total for one run. Frame intervals come from requestAnimationFrame. The form used 12 inputs, four text areas and four menus. All 280 input events per run reached the model and focus stayed in the edited field.

| Measurement | 1280 px before | 1280 px after | 390 px before | 390 px after |
| --- | ---: | ---: | ---: | ---: |
| Scroll script time in ms | 976.5 | 392.5 | 1,672 | 663 |
| Median frame interval in ms | 33.33 | 33.33 | 16.67 | 16.67 |
| Intervals above 25 ms out of 480 | 308 | 280 | 0 | 0 |
| Two form edits, median ms | 1.788 | 1.527 | 1.820 | 1.497 |
| Two form edits, p95 ms | 3.110 | 2.345 | 2.645 | 2.140 |

A follow-up rotated checkpoints 26, 27 and 28 with 15 warm-up cycles and 100 measured cycles per run. Each entry below gives the median and p95 in ms across 300 samples. All selected states, prices and final rows matched. The last optional place belongs to the checkout slot picker. A separate trace at both widths showed that choosing Extra changed the visible price of one card from €20 to €25. Of 150 cards, 148 had menus. The selected menu and 147 other menus changed, with the latter showing the option as unavailable. The p95 for this step rose even as the full cycle improved.

These measurements cover local Angular event handling and change detection on fixed data. They exclude the server, input latency and paint. The 150-card test raised the page size and removed the mobile cap. With the normal 15 cards, the same step took 0.225 / 0.315 ms at checkpoint 26 and 0.240 / 0.770 ms at checkpoint 28 on desktop. At 390 px the results were 0.235 / 0.370 and 0.235 / 0.630 ms. Each pair is the median and p95 of 300 samples.

| Operation | 1280 px at 26 | 1280 px at 27 | 1280 px at 28 | 390 px at 26 | 390 px at 27 | 390 px at 28 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Select one | 1.300 / 1.790 | 0.230 / 0.400 | 0.225 / 0.385 | 1.375 / 1.870 | 0.230 / 0.485 | 0.220 / 0.350 |
| Take last optional place | 1.275 / 1.770 | 1.265 / 2.065 | 1.225 / 2.240 | 1.360 / 1.935 | 1.310 / 3.165 | 1.210 / 2.225 |
| Select, add option, undo, remove | 5.223 / 6.655 | 3.100 / 4.370 | 2.972 / 4.555 | 5.565 / 7.280 | 3.192 / 8.140 | 2.890 / 4.700 |

An isolated production-mode Angular test rendered 60 indicators using the earlier implementation, an experimental computed geometry signal and the current fields. Across both widths and both test orders, median state changes took 0.818, 0.676 and 0.688 ms. The two optimized versions changed places across runs. Median script time per resize was 1.134, 0.980 and 0.771 ms. All three hid the placeholder dimensions, matched SVG output and followed a subsequent fractional resize after two frames. These are Chrome viewport measurements. Native WebView performance remains unmeasured.

### Checkpoint 31 · Components review complete

| Area | Result |
| --- | --- |
| Components `3536f4a` | 295 specs in 54 files. No Sass interpolation warnings. Calendar and info card CSS matched byte for byte before and after quoting the badge names. |
| Base `5da01eb` | 667 Angular specs. All nine public menu type checks passed against the packed library. |
| Template `41d515c` | 7 Angular specs and 83 Node tests. Production JS and CSS totaled 3,337,694 bytes, down 44,177 from checkpoint 15. Initial load was 50.33 kB. |
| Backend frontend `b731778d1` | 1,345 Angular specs and 104 Node tests. Production JS and CSS totaled 14,884,978 bytes, down 132,833 from checkpoint 15. Initial load was 320.97 kB. |
| Both apps | Both builds kept lazy entry and authentication boundaries. Lockfiles agree on the two local tarballs. No packages were published. The 760 px viewport audit passed. |
| Compiled backend UI | Fourteen application scripts, the list group and snap check, and early signaling passed. The open case menu moves its badge between buckets and hides zero counts. |

The full run passed 2,314 Angular specs and 187 Node tests. The server-driven signaling E2E and physical Android checks are outside this run.

| Change | Verification |
| --- | --- |
| List and fullscreen | `35c8b7b` and `3536f4a` cover replacement, addition, duplicate rejection, deletion, reinsertion and refill. Removing two loaded rows from a total of 14 leaves 12. Explicit deltas still take precedence. Both arrows use the same step and column count. |
| Menus and popups | `f457a9c` and `3257aa3` share option state, filtered tabs and counter timers. A 150-option test checks the selection limit once per render and enables the final option after deselection. The popup header and toolbar share one action template. |
| Forms and cards | `45a602a` covers unchanged summaries, validation across fields and live review text. `2589de4` reuses map actions for equivalent stops. The unused `mapLabel` option was removed. Use `mapAriaLabel` for the accessible name. |
| Chrome | Isolated card menus passed five cases at 390 and 1280 px. At 390, 760, 761 and 1280 px the guide displayed new sections, restored fallback text and closed on Escape. Twenty unchanged checks per width caused zero further section lookups. The 136 sampled frames stayed visible and in bounds with a maximum gap of 17.5 ms. |

The Components parser count fell from 705 at checkpoint 28 to 92 across 39 templates. This includes 66 signal reads and 26 method calls for live state, including conditional menu rows, labels, form formatters and validation. Ordinary callbacks can change without replacing the input model. Event and host bindings are excluded. The other frontend counts stayed at 575 in Base, 2 in the template and 1,899 in the backend frontend.

These are source counts. The earlier Chrome timings apply to the measured revisions and layouts. Desktop Chrome with a narrow viewport cannot establish Android WebView performance. See [139.05](#msc-13905--browser-and-android-verification) for the device comparison.

## Frontend assets and mobile packaging

**139.02 completed.** Base `9216970`, template `d315411` and backend frontend `ec4a6f0a5` were tested locally. Both clients used the same cached, unpublished Angular package. The build profiles remain production HTTP and standalone GitHub Pages as described in the [backend 1.5.0 notes](releases/v1.5.0.md) and [template release notes](../../../myscoutee-template/guides/development/reference/release-1.5.0.md).

| Files | Template before | Template now | Backend before | Backend now |
| --- | ---: | ---: | ---: | ---: |
| App-owned `src/assets` | 35 | 6 | 157 | 149 |
| Production `assets` including call WASM | 36 | 18 | 149 | 148 |
| Standalone `assets` including call WASM | 36 | 18 | 158 | 157 |
| Production `assets` plus `media` in bytes | 10,091,903 | 9,319,106 | 15,943,538 | 15,942,933 |

### Media ownership and verification

| Group | History, decision and check |
| --- | --- |
| Profiles | The former template frontend bundled 18 WebPs in `c035767`. All 772,702 bytes match the public MinIO fixtures in template `83acc88`. HTTP keeps the existing public keys. Local and Pages use the same six photos at that pinned GitHub revision. All 18 remote files were fetched and compared with both local copies. The backend keeps its own demo identities and remote portraits. |
| Stored photos | Local bootstrap updates old bundled paths in saved profiles, chat members, senders and read receipts. New messages take the profile image from the user record. Specs check sizes, repeated loads, custom URLs, deleted photos and edited messages. Both Mongo seed sets still match the profile keys. |
| Demo selector | Both previous selectors hid a failed image without showing initials. The shared selector now overlays the image on the initials. In isolated Chrome at 390 and 1280 px, 50 ms samples covered both successful and blocked small-image requests. IndexedDB contained four profiles and four message copies with matching sender and reader photos. |
| Branding | Base ships six identical icons and two heart images with the branding permissions. Both manifests keep their install paths, the template root favicon uses the same ICO, and the backend retains its three card images and 1024 px iOS icon. Upload fixtures, manuals and publication tools read artwork from the installed package after frontend dependency installation. |
| Fonts and calls | Backend `0cc3f30c5` and retired template `2d555af` shared the Components fonts. Both clients still emit the same 56 font files and the same on-demand Wire WASM. Only the template copies the title TTF, license and attribution from Base. Chrome confirmed the title font loaded. |
| Translations | Each app retains its versioned catalogs. The two template languages each have 1,818 messages and the four backend languages each have 9,189. Their keys match within each product. The output files match the previous builds byte for byte. Base specs cover cache replacement and offline language selection. |
| Examples and product files | All four Sample Card SVGs match the local, demo and E2E seed references. The backend retains the five runtime files for the affinity graph, 122 English and Hungarian illustrations matching the help sections, two payment SVGs, fitness artwork and article fallback. The graph README stays in source. |
| Articles | Backend `d9e2a1c84` kept eight WebPs and provenance data in local and Pages builds. The [1.4.5 release](releases/v1.4.5.md) moved server media to WebP. HTTP uses public media keys. During HTTP failover to local data the missing illustrations now use the precached article SVG. Tests cover all eight images in cards and details, healthy HTTP, Pages paths, saved service references and external URLs. |
| Offline shell | Backend `2f1ac97f6` cleared cached debug state. The template now clears both readiness and debug on offline navigation. The worker tests, stamped HTML, separate cache prefixes, app versions, Pages redirects and manifest icons were checked. Only HTTP builds include the nginx recorder script. |

The Base suite passed 669 specs. After the Node ESM import correction, 47 focused Base specs passed again. The template passed 7 Angular and 84 Node tests. The backend passed 199 targeted Angular and 104 Node tests, then 21 Angular checks in the final focused run. Both Pages builds opened in isolated Chrome at both widths. These checks used local fixtures and did not exercise a live server or native WebView.

### Mobile packaging (139.03)

**Build each frontend outside its parent checkout.** Copy just the template’s `frontend/` tree or check out the backend’s frontend repository by itself. In each clean directory, install the declared dependencies and use the app’s own configuration and supplied build credentials. Build the web client and its Android package without the parent project or server. Verify that each APK contains its own web output.

**Mobile packaging is part of each frontend build.** The backend keeps its existing frontend repository as a submodule at `frontend/`. The template keeps `frontend/` in its own repository. The shared Android, iOS and Huawei projects belong in `myscoutee-base/mobile/`. Each frontend supplies its web output and app-specific settings through the same build inputs for a source checkout or a versioned dependency. Keep the existing native bridge and update contracts.

| Current mobile checkout | Destination after migration |
| --- | --- |
| Native projects, WebView bridge, signing logic, update handling and reusable tests | `myscoutee-base/mobile/` |
| Identity, icons, app-specific strings, server origins and native extensions | Each app’s `frontend/mobile/<platform>/` |
| Android signing and Firebase files | Move `keystore.properties`, `app/release.keystore` and `app/google-services.json` together under the backend's `frontend/mobile/android/`. Preserve these paths and their Git ignore rules. The template supplies its own files. |
| Other required ignored files, including SDK configuration in `local.properties` | Move each with the project it configures, with the same relative path and ignore rule. |
| `android/myscoutee-frontend`, generated `assets/www/`, Gradle caches and build outputs | Retire the nested checkout and regenerate outputs from each frontend. Delete the old local mobile checkout after verification. |

Apply the destination ignore rules before moving private inputs. Check that the files remain untracked and excluded from package archives. Remove the old repository dependency from builds, CI and workspace configuration. Do not retain a symlink, fallback checkout or extra configuration directory for the migration.

Android release signing in `android/app/build.gradle.kts` (commit `f671a2d`) uses the ignored `android/keystore.properties`. Its local `storeFile` resolves to `android/app/release.keystore`. Verify a signed APK from the new location against the previous release certificate before deleting the original copy. Repeat the isolated builds after removing the local checkout.

The parent (`77611bf8d`) and nested frontend (`344d79a92`) had clean tracked files and no stashes on 2026-12-21. Both matched their live `origin/master` branches. Repeat the check before removal.

Mobile inspection at `myscoutee-mobile` revision `77611bf` found one frontend input. Android Gradle and `android/scripts/build-frontend.sh` both point at the backend frontend submodule. Huawei uses that Android build. The iOS workflow, `ios/prepare.sh` and `ios/Scripts/bundle.cjs` use the same path. The iOS script reads the heart logo and the backend's 1024px icon, which the template lacks. The existing CI mobile build numbers advertise releases to the API. They do not build a template APK.

### MSC-139.03 · Standalone Angular and mobile builds

| Owner | Checked revision or input | Result |
| --- | --- | --- |
| Base mobile | Native sources from `77611bf`, moved in `1383dec` | Shared Android build, WebView bridge, signing, update logic and dormant iOS and Huawei sources. No nested frontend or private app files in the npm package. |
| Backend frontend | `d3416e101`, `ea2cd4128` | Angular plus native inputs. The APK retains application ID `com.myscoutee.mobile`, release certificate from 1.5.2 and next version code 8. |
| Embedded template | `6e42eb6`, `6015783` | Independent `com.myscoutee.template` debug APK, code 1. A derived app must set real origins, signing and optional provider credentials. |
| Isolated checkout | Before and after removing the old local mobile repository | Two clean builds per app. Both APKs matched all web files by path and bytes, 303 backend and 112 template. Android JVM tests passed. No parent checkout, backend service or sibling source was present. |
| Product tools | Paths for dev, prod, E2E, Pages, QA, packaging and documentation | 104 backend and 84 template Node checks passed. Both i18n audits, 12 packaging checks and 7 nginx route tests passed. |

The old mobile repository and nested checkout had no local-only branches, tags,
stashes or edits. The backend's four ignored Android inputs were compared byte
for byte before removal. The iOS workspace passed 4 bridge and 6 configuration
checks. Native iOS and Huawei builds remain disabled.

The nginx inventory predates the shared controllers. The MSC-133 packaging
inventory covered only four domains. Rebuilding the domain list from Base,
including inherited AuthEndpoints and DeploymentEndpoints mappings, and reading
the shared document routes restores both original public route maps byte for byte.
The template reads its routes from the installed Angular package. The backend
extends the same package with its own routes.

### MSC-139.04 · Matrix verification

| Owner | Inputs | Verification |
| --- | --- | --- |
| Base | `43bcf40` and `c0840e4`, version 1.6.0 | All nine outputs. 669 Angular specs passed. A Maven Central 429 cleared on Java retry in [Actions](https://github.com/fssrepository/myscoutee-base/actions/runs/50921761594). Compared the [updated build](https://github.com/fssrepository/myscoutee-base/actions/runs/50926680323) to GitLab 666. |
| Template | `0e6d4fe` | [Actions](https://github.com/fssrepository/myscoutee-template/actions/runs/50927625445) and GitLab 662 produced identical manifests, web archives and unsigned release APKs. GitLab 667 used the same web bytes with `ANDROID_SIGN=true`. The downloaded APK matched the disposable signing certificate. Removed the test inputs. |
| Backend frontend | `d0a97a624` | [Actions](https://github.com/fssrepository/myscoutee-frontend/actions/runs/50927620550) and GitLab 663 built unsigned APKs. Compared GitLab 663 and 669 with Android SDK tools. Only 669 contained the synthetic Firebase configuration. Both APKs were unsigned and the web archives matched. |
| CI | `770ea46` and workflow `11236a5` | 31 adapter tests and seven frontend tests passed, including registry transfer against an in-memory endpoint, digest checks, invalid flags, cleanup and disabled Android. GitHub tagged publication, private signing and live Firebase delivery remain untested. |
| GitLab qualification | Local group runner, API pipeline, `LAB_MATRIX_CHECK=true` | Each manual job published a unique QA tag, generic package and release links. Downloaded every linked file, checked SHA-256, removed the temporary release, tag and package. No downstream or deployment jobs. |
| GitHub qualification | Feature branch builds, temporary draft with no tag | The Base draft round trip verified 9 packages and the manifest. The tagged publishing job stayed gated. No public release or package-registry write. |
| Server | Packaging `a7ec07a` | 12 packaging checks, 18 Compose selections across the two products and 3 build profiles. An explicit language wins, an unset variable reads server/.env, and an empty or missing value selects Go. |
| Retired GitLab frontend | Project 13, upstream master includes `5161760` and all 3 tags | Removed after preserving the Pages deployment references. GitLab reported 11,539,928 bytes. Removing six retained build archives freed 35,475,456 bytes. No local template-server project remained. |

GitLab 666 and the updated GitHub run used the same Base revision. The comparison found
identical file contents for all npm modules, source archives and the NuGet
package. The Java archive recorded `FROM-CACHE` versus `executed` in the
compilation report. Every Java artifact matched. The private runner's restrictive
checkout modes changed the npm tarball hashes. The qualification job now applies
Git's file modes to tracked sources inside the isolated clone before packing.
Private inputs stay outside the package.

The application tag triggers the frontend workflow. The backend checks out
only its pinned frontend and targets the frontend repository. The template
publishes in its own repository. The build jobs have read access and release
publication requires a matching tag and locked stable dependencies. The backend
needs release access to the pinned frontend repository. Manual runs are build-only.
iOS and Huawei are disabled.

The same Gradle task assembles the production APK for both modes. The GitHub
repository variable or GitLab CI/CD variable `ANDROID_SIGN` defaults to `false`.
This produces `frontend-<version>-android-unsigned.apk`. Version tags also publish
the unsigned intermediate through the calling repository's GitHub Maven registry.
An installable update requires the original app signing key. An explicit `true`
requires the signing files. Missing inputs fail that build. GitHub branch checks
remain unsigned. GitLab qualification used a disposable key and synthetic data.

The Android Firebase client configuration is independent of signing. Only the
backend uses it here. The Android app reads the generated resources in
`MainActivity.getNativeFirebaseAuth` and the messaging bridge checks
`BuildConfig.FIREBASE_CONFIGURED`. The web client obtains its own settings from
`/deployment/configuration/firebase-config`. Both v1.5.0 DEBs matched their
published SHA-256 values. The package and nested image inspection found no live
Firebase credential. The server mounts its own service account at deployment.

### MSC-142.05 · Rendering review

Starting revisions are Base Angular `c0840e4`, template `f498923` and backend
frontend `bc1508e09`. The table counts ordinary component method calls in
Angular bindings and inline templates. Event handlers, detected signals and
unclassified service calls are outside the count. One binding can include
several calls. The counts measure work remaining for inspection, not speed.

| Area | Initial templates | Initial calls | Removed | Still present | Templates still containing calls |
| --- | ---: | ---: | ---: | ---: | ---: |
| Base Angular | 12 | 128 | 128 | 0 | 0 |
| Template | 1 | 1 | 1 | 0 | 0 |
| Backend, 20+ calls | 17 | 676 | 676 | 0 | 0 |
| Backend, 5–19 calls | 34 | 294 | 294 | 0 | 0 |
| Backend, 1–4 calls | 28 | 59 | 59 | 0 | 0 |
| Total | 92 | 1,158 | 1,158 | 0 | 0 |

Changed source and spec files since the checkpoint: Base 27,
template 5, backend frontend 195.

#### Rendering checks

- Reviewed earlier entries in the template frontend (`fb6f968`, `2d555af`),
  backend frontend (`6035006f2`, `61f4b71f8`) and Base (`8ed5291`, `d48d68e`).
  Sample cards retain calendar properties and cursor pagination. The demo
  selector resolves role-specific visibility when replacing its users. The
  password meter keeps the original ASCII score and Unicode validation rules.
  Document accordion rows follow language, contact, selection and open state.
  The targeted run passed 14 Base tests and one isolated template service test.
- The template chat in retired frontend commit `c035767` and the workspace
  chat in `592d15506` counted reactions in order of first appearance. Both
  use the same pure pipe on replaced reaction arrays. The Base package built
  and passed 18 focused specs including a live reaction replacement.
- Workspace filters introduced in `87da35280` now render four sections with
  one typed menu loop. Selecting or removing an option rebuilds its model
  and preserves the other menus. The event editor tracks publication status
  along with the store's read-only signal. The checkout callback still reads
  the selected payment method. The packed Base was installed in both clients.
  The backend frontend passed 43 focused checks in eight files.
- Asset checkout and event baskets now retain unchanged rows. The 15 focused
  tests included adding, replacing and removing items and changing currencies.
  The two timeline views from `eceaa3a27` and `458f6a8d5` share the chart
  calculation and retain their own vertical scales. The operator and chart
  run passed 26 tests. Another 20 checks covered scheduling and live job
  progress, including the transition from 99 percent to completion.
- The pricing editor from `a8ccfc27e` and `9708ae64d` still had four choices
  after `3a2f81245` added realtime payment currencies to the workspace.
  It now uses the same deployment service as cash receipts. Online choices
  come from the server snapshot and local choices from the demo exchange
  rates. Saved codes survive delayed or missing rates. Checkout, assets,
  slots and pricing display the currency code without symbol overrides.
  The targeted run passed 23 tests in five files including HUF retention.
  Neither Base nor the template owns a payment editor.
- Checkout selection and optional capacity from `69c83204b` and `644556943`
  now update the same prepared slot summary. The policy panel and its
  editor share the consent state and keep row identity when approval arrives.
  The run covering these changes passed 63 tests in 11 files. Chrome on
  390 and 1280 px kept 150 rows over 240 scroll steps and returned to zero.
  Both views showed HUF 20, 25 and 20 after adding and removing an extra.
  Two samples 65 ms apart at each step showed no intermediate wrong total.
- Chat menus and thread state from `42a2af353` and `02a81c159` update on
  message, membership and selection changes. The chat run passed 64 tests.
  A second run passed 16 tests, including shared local audio reads and
  image markup from `394dec7b9` in the help editor and seeded documents.
- The tournament, contacts and profile run passed 22 checks. Two matching
  review controls introduced in `644556943` now share one status menu.
  Four checks covered queue counts, paging and report links. The landing
  list queries from `69b8f9e38` now use the same prepared cards as the page.
  A combined run passed 110 checks in 20 files, including network changes,
  articles, checkout, tickets, payment methods and content moderation.
- The subevent and group editors passed 46 focused checks. Another 16 covered
  the event editor, including draft updates and slot overrides. The report,
  leaderboard and feedback run passed 127 checks. The profile, coupon and
  feedback forms passed 15 checks, including reopening an untouched profile.
  Experience imports, help and landing links passed 57 checks.
- The home deck now prepares slides per row. Both suggestion lists share one
  pass over the social cards. The asset editor tracks the form type and
  category separately from free text. The local Angular build and 58 focused
  tests passed. Replacing one item while reordering two rows rebuilt only
  that item. The same test covered selection, locale, grouping and deletion.
- The shared event rows and membership views passed 202 focused tests.
  Another 115 covered subevent positions, summary counts and live updates.
  The activities popup now reads filters and paging from its store. Changing
  an event invalidates the corresponding card. The onboarding test reads
  both input signals and verifies a subsequent message change in place.
- The full run passed 673 Base tests, seven template tests and 1,362 of
  1,363 backend frontend tests. The only failure compared a signal directly
  with text. After correcting that expectation, all 16 tests in the three
  selected specs passed. The two clients also passed 55 and 72 Node checks
  for startup, caching, recovery and push.

### MSC-139.05 · Browser and Android verification

On 22 December 2026, Chrome opened the production builds at 1,280 × 900
and 390 × 844 against separate disposable Go E2E stacks. Both clients
opened demo entry, accepted consent, signed into the same seeded account
as their baseline, opened the chat list and a conversation, and displayed
the notification list and permission controls. Both local deployments
reported push unavailable. The final passes had no uncaught page errors
or same-origin HTTP failures.

The initial production comparison exposed a load-order regression. In
Base `32d0c51`, the worker manifest mapped packaged modules to the same
source keys as the application. The chosen adapter could depend on Angular
output order. The backend then fetched 434,787 decoded bytes of workspace
code on entry. The network initiator was the shared landing chunk's
dynamic import of `HTTP_ENTRY_ADAPTER_TYPES`.

Base `e49e9e1` preserves application entry keys and only assigns unclaimed
keys to Base. A regression test failed before the fix and passed for both
output orders. Base `596bb2a` and frontend `f096a4177` also exposed a
dependency from shared account actions to the default adapter registry.
Operator settings imported the default concrete services in the same file.
Base `2339080` and frontend `7cfa013db` split both shared owners from their
concrete implementations. Each production manifest now contains one entry,
one workspace and one local adapter group. The template uses the default
bindings and the backend uses its own. The focused run passed 56 Base
tests, 118 backend tests, 14 template and 19 backend startup checks.

The 1.6.0 archives from GitLab runs 662 and 663 used the same Angular
source trees as the starting commits above. The final local builds used
the sources and lockfiles committed in template `6ef2d1c` and frontend
`7cfa013db`. Sizes below are uncompressed bytes. Entry includes main and
its preloaded chunk. Nginx serves the optional diagnostic script separately.

| Client | Root JS files | All root JS before → after | Entry JS before → after |
| --- | ---: | ---: | ---: |
| Template | 29 → 29 | 3,290,256 → 3,290,663 | 1,406,546 → 1,406,988 |
| Backend | 91 → 86 | 14,838,594 → 14,818,399 | 1,790,096 → 1,788,509 |

#### JavaScript on first use

Chrome DevTools measured additional script requests per step on desktop.
The first reload disabled caching. A priming pass and normal reload
followed, with service workers blocked to isolate the HTTP cache. All
warm script names and decoded sizes matched the cold run. Warm script
transfer was zero through the conversation on both revisions.

| Client and action | Scripts | Cold transfer B before → after | Decoded B before → after | Warm hits |
| --- | ---: | ---: | ---: | ---: |
| Backend entry | 3 | 474,752 → 474,266 | 1,820,761 → 1,819,176 | 3 |
| Sign-in | 6 | 549,102 → 549,319 | 2,330,886 → 2,321,732 | 6 |
| Chat list | 3 | 127,638 → 128,221 | 568,222 → 568,431 | 3 |
| Conversation | 0 | 0 | 0 | 0 |
| Template entry | 4 | 374,979 → 375,386 | 1,438,811 → 1,439,252 | 4 |
| Sign-in | 6 | 223,650 → 224,011 | 949,492 → 948,681 | 6 |
| Chat list and conversation | 0 | 0 | 0 | 0 |

<details>
<summary>Production script names by first request</summary>

| Client and step | Before | After |
| --- | --- | --- |
| Backend entry | `chunk-0fbe5f40.js`, `main-bb09999f.js`, `chunk-689dc68f.js` | `chunk-de006d44.js`, `main-e23cdc6f.js`, `chunk-5cae7135.js` |
| Backend sign-in | `chunk-f0173245.js`, `chunk-9bc4a1d4.js`, `chunk-701dc291.js`, `chunk-2080bcdf.js`, `chunk-59449912.js`, `chunk-7a9fe67b.js` | `chunk-1a19579a.js`, `chunk-1613876f.js`, `chunk-c823a1ae.js`, `chunk-b731178f.js`, `chunk-0373b1d0.js`, `chunk-e03a5a04.js` |
| Backend chat list | `chunk-05a4f8b7.js`, `chunk-237d69c1.js`, `chunk-2e0c54f5.js` | `chunk-63edfcdd.js`, `chunk-237d69c1.js`, `chunk-7d1a448e.js` |
| Template entry | `chunk-b6868117.js`, `main-146f2c81.js`, `chunk-6100a662.js`, `chunk-9616f146.js` | `chunk-a6dc1e84.js`, `main-ef8ef005.js`, `chunk-c661307f.js`, `chunk-33812604.js` |
| Template sign-in | `chunk-15f6896e.js`, `chunk-cd1c33f5.js`, `chunk-96efaa8d.js`, `chunk-e7b308f3.js`, `chunk-5b25cf1f.js`, `chunk-6721d841.js` | `chunk-76c59ecf.js`, `chunk-b8eceeb5.js`, `chunk-a94b7664.js`, `chunk-21f7d071.js`, `chunk-305332e9.js`, `chunk-94b947b0.js` |

</details>

A separate localhost test loaded the stamped production service workers
in headless Chrome. On both clients and viewport widths, the waiting
worker reported the new build ID. After activation the controller
reported that ID and the prior application cache remained available.

#### Android

Device 22126RN91Y running Android 14 and WebView 159.0.8154.107
opened the local Template debug APK against the Go server. The device
showed the location and notification prompts and both permissions were
granted. The notification prompt used the native bridge directly. This
build had no Template Firebase client, so the app correctly kept the
push control unavailable. Demo login used the local authentication API.

A local API response supplied the test header `X-MyScoutee-Mobile-Build`
with `apk/2`. Android posted one update notification for the direct
install. Installing debug build 2 over build 1 retained the demo session
and dismissed the notice.

The same phone then ran the backend frontend (`cdc5e9c01`) as
`com.myscoutee.mobile.debug` alongside the existing MyScoutee 1.5.2.
The test used the existing Gradle input `-Pmobile.app` with a separate
copy of the mobile app properties and Android profiles. Only the display
name and application ID differed. Both local debug APKs matched all 298
files in the backend Angular production build.

The local Go server accepted demo sign-in. The phone opened the chat
list, a conversation and the notification list. The chat WebSocket
connected. Android granted location through the app and notification
permission through the native bridge. The debug ID has no configured
Firebase client, so the in-app push switch stayed disabled.

With build 8 installed, the local test server advertised `apk/9` in
the update header. Android posted one update notification. Installing
build 9 over build 8 retained the session, reopened `/game` and cleared
the notice. Both disposable apps were removed after testing. The original
backend app's version code, version name and last update time were unchanged.

The scroll fixture first omitted fonts. An independent check against
the real app then found that Android also sent every `/media/` request
to the server. With the local connection removed and the cache disabled,
the bundled icon font failed while the packaged favicon worked. Base
`21305f9` lets the WebView and worker read packaged top-level fonts.
The server retains public media, nested uploads and explicit routes.
The same offline check then loaded and decoded all 128,352 bytes of
Material Icons with and without the service worker. Both Android clients
passed four local tests each. All 56 packaged font files in each APK
matched their Angular outputs.

On the backend phone builds, both before and after the update, the
same disconnected test decoded Material Icons (128,352 bytes) and
Roboto (21,884 bytes) with the worker active and bypassed. With the
connection available, the server handled a public media request and
returned HTTP 200.

The [release checklist](TODO.md#msc-141--160-release) covers store updates
and the device owner’s manual Firebase checks after deployment. No production release ran.

The final feature branch passed the [Base matrix](https://github.com/fssrepository/myscoutee-base/actions/runs/50954775845)
and both web and Android builds for [Template](https://github.com/fssrepository/myscoutee-template/actions/runs/50954794963)
and the [backend frontend](https://github.com/fssrepository/myscoutee-frontend/actions/runs/50954805497).
The publication jobs were skipped. The phone test used a debug APK.
The CI packages stayed unsigned.

#### List and form performance

Headless Chrome and the phone rendered the same two local Angular
component builds with fixed data. These fixtures isolate rendering from
API traffic. They predate the final packaging fixes. An initial run
omitted font responses, so the numbers below use the repeated run with
the actual Material Icons and Roboto files available. Each build ran
twice per device, with the order reversed on the second pass.

Each trial scrolled 150 checkout slots down 3,000 CSS pixels and back
over 240 frames. Each 20-field FormFlow trial dispatched two input
events per cycle, one text input and one textarea, each followed by an
Angular tick. It discarded 40 warm-up cycles and recorded 100. Form
times exclude paint, physical typing and network latency.

| View | Mean script time per scroll, ms | Frame median / p95, ms | Form cycle median / p95, ms |
| --- | ---: | ---: | ---: |
| Chrome 1,280 | 471.5 → 288 | 33.3 / 50.0 → 33.3 / 33.3 | 1.695 / 2.519 → 1.600 / 2.444 |
| Chrome 390 | 728.5 → 553.5 | 16.7 / 16.7 → 16.7 / 16.7 | 1.332 / 2.070 → 1.627 / 2.469 |
| Android WebView 360 | 1,827 → 1,618 | 16.7 / 16.8 → 16.7 / 16.8 | 4.600 / 6.495 → 4.700 / 7.500 |

All requested scroll positions were reached. Each run returned to the
top with the original row count. The input values and focus survived
the edit sequence. The phone used 11.4% less JavaScript time while
scrolling. Median frame time was unchanged. The two mobile layouts
showed slower form samples. These measurements do not establish an
application-wide speedup.

### MSC-139.06 · Dating Lite on Go

The backend and template choose one server at build time. An explicit
`SERVER_LANGUAGE` selects it. Otherwise the project default applies,
with Go as the fallback. The build matrix covers Base packages and
frontend targets. The following checks cover the [Dating Lite behavior](releases/v1.5.1.md#dating-view).

| Java reference | Go coverage and result |
| --- | --- |
| `EventSchedulerTest` | Eligible public members with affinity links formed one room. The job counted two people. A pending member, a non-public member, an undersized roster, a deleted event, a work event and an event outside the configured scope produced no extra assignments. |
| `EventSchedulerTest` and `BackendChatServiceTest` | The second scheduler check skipped a run that was no longer due. Repeating the assignment kept one room, one welcome, two owner copies, one outbox item and one in-app notice per member. Nonmembers could not read the chat. |
| `BackendChatServiceTest` | Both owners received one unread message. Opening the first page twice cleared only the reader’s count. A reply, a retry, an unauthorized edit and a valid edit preserved the correct counters and previews. |
| `UserLoginSessionServiceTest` and `BackendHomeUserProfileServiceTest` | Demo sign-in, session reuse, invalid and conflicting attempts, logout, Lite by default, stored mode changes, owner checks, all four visibility choices and separate Chat, Contacts and Advanced counts passed. |
| `HomeGameCardsServiceTest` | Saved filters, profile details, inclusive bounds, visibility, workspace and operator exclusions, counts before pagination and the next unseen card passed. |
| `NavigatorContactsServiceTest` | Cross-workspace and unsaved contacts were refused. Repeating a request or approval preserved one notification and the correct pending count. Only the recipient could approve the current version. Chat opened after approval. |

The first scheduled test reproduced a missing unread count. The Go
implementation introduced in Base `71c9dd4` used an empty sender for both
edits and system posts. Java's `initialSystemMessageIsStoredOnceAndIncrementsEveryParticipantChatCounterOnce`
and both Java chat implementations count a new system message for every
owner. Base now updates previews separately on edit and batches the user
counter writes on insertion. The existing message ID prevents duplicate
increments on replay.

Go 1.26.2 ran `go test -count=1 -v ./...` in the Base, backend and
template Go modules. The application workspaces resolved the Base module
to the tested checkout. Base passed 23 tests and the backend passed 19.
The template compiled with no Go test files. A separate local check with
the template's default chat presentation verified the support chat
counter after insertion, replay and read.

Four additional tests passed in the backend Go module with
`go test -count=1 -v -tags=integration ./domain/accounts/controller ./domain/events/controller`.
Set `MYSCOUTEE_TEST_MONGO_PORT` and `MYSCOUTEE_TEST_REDIS_PORT` to the
loopback ports of disposable instances. The run used MongoDB 8.2.5
as a single-member replica set and Redis 8.6.1. Each test dropped its
own generated database. The test job used a due daily interval and
synthetic event data. It verified in-app delivery locally. It did not
exercise a live Netcup schedule, an external push provider or a VM.

## MSC-139.07 · React example and frontend selection

Both frontend roots select one web build with `FRONTEND_FRAMEWORK`.
Unset and empty values select Angular. The backend ships Angular only.
Selecting React there stops before npm installation. The template can run
`FRONTEND_FRAMEWORK=react make -C frontend web` and use the same selection
for Compose or a native build. Angular remains the release default.

The Base package `@fssrepository/myscoutee-base@1.6.0-react` contains a
small React 19 and Vite hike invitation. It reuses the Base launcher
artwork. It needs no Components package, account or server-side state.
The template supplies the title and version. The monolith keeps its
checked-in route policy for this single page. It has no client router.
The [full React client proposal](reference/archived-proposals.md#msc-143--reusable-components-and-react-template) was cancelled.

The native extraction in Base `1383dec`, frontend `ea2cd41` and template
`6015783` used the same Angular output directory. Android and Huawei now
package the selected production files. The iOS bundler reads the module
and stylesheet from the selected page and still checks Angular's startup
manifest for Angular builds.

| Check on 2026-12-22 | Evidence |
| --- | --- |
| Unit and package tests | Vitest rendered the invitation. The installed package checked branding, version and embedded assets. All 81 CI adapter tests passed. |
| Local Go monolith | Extracted each Compose production nginx image's web files and served them through the isolated E2E nginx with the same healthy Go server. Angular opened the login screen and React changed the count from 4 to 5 to 4 at 1280 and 390 CSS pixels in headless Chrome. The demo users endpoint returned 200. The dev synchronizer also produced the React document. |
| Phone | Installed the debug Templates APK alongside MyScoutee. The 360 px Android WebView joined and left the hike. The final package added the license file without changing the displayed files. |
| Android and Huawei | Local debug tests and APK byte comparisons passed for both builds. A clean checkout also built the web archive and unsigned Android production APK and verified all six web files. Huawei push and store signing were outside this test. |
| iOS | Prepared both template web bundles with a test icon. The six configuration tests and four bridge tests passed per framework. A native simulator build requires macOS and Xcode. |

## MSC-146 · Angular bundle and list measurements

On 2026-12-29, the production build of frontend `d5ec089fe` was compared with
`3bfdc92f8` using the same installed dependencies. A third build used the
Angular package built from Components `043cf81` in an isolated copy of the
updated frontend. The application dependency pin did not change.

### JavaScript downloads

All three builds used Node 24.22.1 and `npm run build:prod` with the same build
ID and timestamp. Headless Chrome 159 loaded the production page over loopback
with a fresh ready status in the HTML, gzip level 6 and service workers blocked.
The server readiness response was simulated. The builds excluded the optional
nginx diagnostics script. All three rendered the entry page and requested three
scripts. A cache-priming pass followed the cold run. Warm script transfer was
zero in each case.

| Measure in bytes | Before | Updated, pinned | Updated, local Components |
| --- | ---: | ---: | ---: |
| Cold entry JS transfer | 478,600 | 478,468 | 479,517 |
| Decoded entry JS | 1,845,589 | 1,845,560 | 1,847,585 |
| All root JS on disk, including lazy modules and service worker | 14,804,537 | 14,767,077 | 14,769,150 |

The separate check below used Chrome module preloads from the generated
`startup-bundles.json`. Each row shows the extra transfer for scripts first
needed at that step. This measures dependencies without a user session or
popup interactions. The startup pair excludes the third script that ran on
the actual entry page.

| Step | Requests before → updated | Before (B) | Updated, pinned (B) | Updated, local Components (B) |
| --- | ---: | ---: | ---: | ---: |
| Startup pair | 2 → 2 | 469,351 | 469,216 | 470,265 |
| Home and side menu | 5 → 5 | 539,168 | 540,471 | 539,184 |
| Activities | 2 → 2 | 73,419 | 68,776 | 68,779 |
| Chat | 1 → 1 | 53,741 | 53,420 | 53,424 |
| Subevents | 1 → 1 | 13,104 | 13,484 | 13,481 |
| Resources | 2 → 3 | 58,151 | 58,383 | 58,388 |
| Checkout slot picker | 1 → 1 | 9,952 | 9,954 | 9,955 |
| Event Explore | 1 → 1 | 25,490 | 25,484 | 25,487 |
| Total | 15 → 16 | 1,242,376 | 1,239,188 | 1,238,963 |

Across 102 manifest entries only the four resource views gained a request.
The resource list and asset search share an independent menu module (637
decoded bytes in the pinned build). Opening either view leaves the other
implementation lazy. The full local package adds 917 bytes to the cold entry
transfer compared with the original build.

### Updating the last of 300 cards

Both sides used Components `043cf81` to hold date formatting constant.
Chrome alternated the versions at 393 and 1320 CSS pixels. Values below are
medians in milliseconds. These runs used desktop Chrome with a touch viewport
at 393 pixels. Device WebView timing is unverified.

| Workload | 393 px before → after | 1320 px before → after |
| --- | ---: | ---: |
| First Activities list fill and change detection | 9.0 → 9.5 | 8.8 → 9.1 |
| Activities badge and change detection | 1.5 → 0.8 | 1.4 → 0.8 |
| Casual subevent row projections after membership update | 1.3 → 0.1 | 1.3 → 0.1 |
| Tournament row projections after membership update | 2.1 → 0.1 | 2.1 → 0.1 |

The Activities comparison used the handler in `a46226ec5` and `79c9cf7b8`,
the event card converter, a real SmartList and a simple button per row.
The 80 samples per version and width included checks for focus, total, badge
and source. Creating the keys added work on initial fill. Badge update p95
fell from 2.2 to 1.1 ms at 393 px and from 2.1 to 1.2 ms at 1320 px.

The subevent check compared `79c9cf7b8` with `3bfdc92f8` using the controller,
converters and Angular row signals without DOM rendering. Each of the 240
samples per case and width read all 300 projections. Previously all 300
recomputed. Now 299 retain their original reference. The initial projection
p95 varied across runs, including 2.0 → 2.3 ms for casual rows at 393 px and
3.0 → 3.4 ms for tournament rows at 1320 px in the repeat run.

The indexed SmartList path requires a unique key and a stable group and sort
position. It still copies arrays to preserve previous snapshots. Explicit
predicates, missing channel identities, ordering changes and subscribers
requesting all sources can still require list traversal. The pinned package
uses the older predicate fallback for direct row updates.

### Server updates and repeated lookups on 2026-12-29

The second pass compared frontend `3bfdc92f8` with `22b6c8171`
and Components `ae97e2c`. Headless Chrome 159 alternated the old and new implementations with 300 records and
the same two viewport sizes. Times are medians in milliseconds. These runs
used desktop Chrome, including touch emulation at 393 px. They do not measure
an Android WebView.

| Workload | 393 px before → after | 1320 px before → after |
| --- | ---: | ---: |
| Explore membership update and change detection, run 1 | 0.8 → 0.3 | 1.2 → 0.6 |
| Explore membership update and change detection, run 2 | 1.6 → 0.7 | 1.6 → 0.6 |
| Merge 300 messages on reconnect, including index creation | 1.9 → 0.1 | 1.9 → 0.2 |
| Insert one live message into the ordered history | 0.2 → <0.1 | 0.2 → <0.1 |
| Resolve all owned assets by type and ID, including index creation | 0.095 → 0.020 | 0.095 → 0.020 |
| Resolve 300 selected slots after loading the date cache | 0.085 → 0.005 | 0.085 → 0.005 |
| Recompute 100 selected offer labels from 300 offers | 0.095 → 0.005 | 0.095 → 0.005 |
| Recompute 100 dependency labels from 300 board tasks | 0.050 → <0.005 | 0.050 → <0.005 |

The Explore harness used the actual membership handler, an Angular SmartList
and simple buttons for the rows. It verified the member count, underlying source,
focus and server total. Each run used 40 samples per width and implementation.
At 393 px update p95 changed from 1.7 to 0.9 ms in the first run and from
2.3 to 3.7 ms in the repeat. First fill also varied. Its 393 px median went
from 2.8 to 3.4 ms and from 8.0 to 8.3 ms. No sampled frame interval exceeded
25 ms. These timings do not establish an improvement in the slowest frames.

Other rows measure controller logic without DOM or network work. The chat
test used 108 samples per case, checked the merged output against the previous
implementation and isolated presentation and scrolling. Asset, slot and
board timings use 120 batches of 20 operations with a result check. Two
unchanged Asset Explore checks now make zero availability calls, down from
600. Loading a subsequent page clones incoming cards only.

A TypeScript syntax tree search covered 608 product Angular files plus the
shared Angular, common and React packages and both template frontends. Thirteen ID-based
updates across eight product views now use the same SmartList adapter. A
complete channel key can address the current row directly. Older patches
without a channel or owner may still need a predicate. Shared capacity
changes can invalidate other slot menus. Full snapshots, immutable array
copies, group changes and polling requests that send all known revisions
still do work proportional to the data. The older pinned package retains
the predicate path. The local Components package was tested separately in
both Angular consumers.


### JavaScript downloads after the server update changes

The same loopback tests compared `3bfdc92f8` with `22b6c8171`. Both used
Components `867e00a` for the pinned builds. The third build used a local
snapshot from `ae97e2c`. The app requests a snapshot archive and the Base
configuration selects its revision. The local package test leaves that
selection unchanged.

| Measure in bytes | Before | Updated, pinned | Updated, local Components |
| --- | ---: | ---: | ---: |
| Cold entry JS transfer, three scripts | 478,468 | 478,880 | 480,029 |
| Warm entry JS transfer | 0 | 0 | 0 |
| Decoded entry JS | 1,845,560 | 1,845,503 | 1,848,507 |
| Eight preload steps, 16 scripts in total | 1,239,188 | 1,240,005 | 1,240,720 |
| All 90 root JS files on disk | 14,767,077 | 14,768,204 | 14,771,270 |

All 102 manifest entries retained their script counts. The eight preload
steps followed the order in the first download table for individual views.
They measured dependencies separately from page startup. Warm transfer was
zero for each step. The three production builds emitted the same 25 warnings.

### Full event updates and occupancy on 2026-12-29

Headless Chrome 159 compared frontend `22b6c8171` using the pinned package
with `6270dafa6` using Components `aee4db0`. Each case used 40 samples per
implementation and width. A real Angular SmartList displayed 300 simple
buttons. The tests applied a full event snapshot or a quantity change to
the last card through the corresponding controller method, then checked
the displayed value, source, focus and total. The event harness used a
minimal converter and fixed scope. These are desktop browser timings,
including touch emulation at 393 px.

| Update with change detection in ms | 393 px median | 393 px p95 | 1320 px median | 1320 px p95 |
| --- | ---: | ---: | ---: | ---: |
| Activities event, unchanged position | 1.5 → 0.6 | 3.7 → 1.0 | 2.5 → 0.9 | 3.2 → 1.6 |
| Occupancy quantity | 1.5 → 0.8 | 2.3 → 1.4 | 1.5 → 0.7 | 2.1 → 1.2 |

First render got slower in these runs. Event medians changed from 6.5 to
6.9 ms at 393 px and 6.8 to 7.8 ms at 1320 px. Occupancy medians changed
from 7.6 to 8.2 ms and 6.4 to 7.1 ms. No sampled update frame interval
exceeded 25 ms. The timer includes browser work and can vary with host load.

The same gzip transfer checks used three scripts at startup and 16 across
the separate eight preload steps. Warm transfer was zero throughout. The
first two columns below reproduce the preceding measurements for comparison.

| Bytes | Previous pinned | Previous local | Updated pinned | Updated local |
| --- | ---: | ---: | ---: | ---: |
| Cold entry JS transfer | 478,880 | 480,029 | 478,269 | 479,918 |
| Decoded entry JS | 1,845,503 | 1,848,507 | 1,845,503 | 1,848,714 |
| Eight preload steps | 1,240,005 | 1,240,720 | 1,240,011 | 1,241,678 |

The two new production builds emitted the same warnings as the previous
builds. All 310 selected product tests passed with each dependency. The
new package passed 26 Template tests and 294 shared SmartList tests. The
SmartList component covered 2,376 lines and 1,966 branches with no gaps.

### Contacts, pricing and feedback on 2026-12-29

Frontend `4b8bf3ce1` passed 21 focused Angular tests. The original probes
reproduced 9 rows and totals of 299 then 298 after two failed deletions
from a 10-row window of 300. Both retries now restore the original 10
rows and 300 total. A new search or account change takes precedence.
A successful deletion prepares the 299 returned contacts once each
(previously 1,493 conversions), then fills the page once.

For 300 distinct slot overrides, 45,150 ID comparisons became 300 Set
checks. The first normalized ID wins, including generated IDs. A feedback
edit used to run 1,200 map callbacks across the page and its complete list.
The index now targets only matching positions. Unchanged rows and unaffected
lists retain their references. A changed array still needs a shallow copy.
The popup updates SmartList by ID and propagates the filter counter delta.

Chrome 159.0.8154.58, headless, frontend `b4d0eac39` versus `4b8bf3ce1`.
Values are median / p95 milliseconds over 120 warmed samples for each size.
These measurements isolate method work on 300 rows. They exclude rendering,
network latency and Android WebView. The contacts fixture includes preparation
and reconciliation with a ten-row list double.

| Operation | 393 px before → after | 1320 px before → after |
| --- | --- | --- |
| Contacts refresh | 3.100 / 6.200 → 0.200 / 0.400 | 3.300 / 7.200 → 0.300 / 0.500 |
| Slot overrides | 0.103 / 0.133 → 0.023 / 0.027 | 0.103 / 0.110 → 0.023 / 0.027 |
| Feedback lookup and edit | 0.043 / 0.050 → 0.003 / 0.003 | 0.047 / 0.063 → 0.003 / 0.007 |
| Feedback page construction | 0.040 / 0.060 → 0.040 / 0.060 | 0.040 / 0.080 → 0.040 / 0.080 |

### Payment history and popup identities on 2026-12-29

Frontend `6929c1b6e` passed 75 focused popup tests and 61 payment and asset
tests, including 53 shared payment tests. Both payment chat and receipts use
the same lookup. On a cache miss the Go detail route and the local repository
already check visibility by ID. The previous fallback could make five requests
(one detail, three parallel lists, one repeated detail) in three stages.
The popup now makes at most one detail request. A failed detail read follows
the unavailable path. It no longer substitutes a summary from Explore.
The local test counted one simulated delay and no owner or Explore list
projections. The HTTP test counted one GET with a mock client. These are
request counts, not network timings.

With 300 cached assets, the HTTP adapter copied 300 cards before searching.
It now copies only the hit and none on a miss. Chrome 159, 120 warmed samples
at 393 and 1320 px, showed a median of 0.067 ms before and below the sampling
resolution afterwards. Hit p95 fell from 0.073 and 0.070 ms to 0.003 ms.
The test exercised the adapter cache without network or rendering.

Admin articles now use converted upsert, retaining the `idea:<id>` card key.
They no longer generate a second set of all cards to index a single edit.
Removing an article that left its filter uses the prefixed ID. Payments,
moderation and community groups remove by ID too. The groups cache uses the
existing track key. The original snapshot used predicates internally.
In a separate 300-row controller probe, removing the redundant article
filter saved 0.005 / 0.004 ms median at 393 / 1320 px. This excludes the
SmartList work performed by both versions.

### Angular snapshot verification

The December 29 search covered 608 product Angular files plus Components
and Template. At the start of the audit all three Angular lockfiles, cached archives and
installed core bundles matched `1.6.2-snapshot-angular` (SHA-256 prefix
`f34a8829a5d4`). [Base](../../../myscoutee-base/config/ci/project.json#L5)
selected `867e00a`. Its [cache check](../../../myscoutee-base/config/packaging/packages.py#L157)
requires lock integrity. A different archive with the same version cannot
replace it by filename alone.

The local archive `39a6248440e0` from Components `aee4db0` included
`visibleItemByKey` and `patchVisibleItemByKey`. In a 300-row probe the old
[compatibility path](../../frontend/angular/src/app/shared/ui/smart-list-row.ts)
tested the predicate 300 times for the last row, once after moving it to
the front and 299 times after removal. The local archive used zero predicate
calls in each case. The tests used an isolated installation.

Base `af46af7` now selects Angular Components `644590f`. The Angular locks,
archives and installed packages in Base, MyScoutee and Template agree on
`0bc6d33d5556`. The Base archive stayed at `75fe3a137ccf`. React keeps its
own revision `e04e1bd`, which reproduced its existing archive `8117dca5c7e9`.
Both Angular clients passed the CI snapshot command with a warm cache.
A clean build using the CI script with local Git mirrors rebuilt both archives
byte for byte. Remote builds require the Components and Base commits to be
available first. The local runs covered 297 SmartList tests (2,398 lines
and 1,990 branches, all covered), 47 Base tests, 26 Template tests, 235
targeted MyScoutee tests, both client production builds and 24 CI tests.

### Angular list follow-up measurements

Headless Chrome 159.0.8154.58 ran 120 warmed samples per width with 300
rows. The probes compared the affected methods from frontend `b4d0eac39`
and `c4e9be1c1`, with the reverse thread measured against Components
`aee4db0`. Times below are p95 in milliseconds. Slot measurements isolate
menu preparation and exclude rendering and price recalculation.

| Operation | 393 px | 1320 px | Work per change |
| --- | ---: | ---: | --- |
| Locate the visible reverse chat anchor | 0.450 → 0.050 | 0.450 → 0.050 | 740 → 8 rectangle reads, same row 158 |
| Shared slot allocation | 0.100 → below resolution | 0.060 → below resolution | 299 → 0 unrelated menus built |
| Ordinary slot selection | 0.001 → 0.001 | 0.001 → 0.001 | No unrelated menus in either run |
| Roster counts and viewer lookup | 0.008 → 0.005 | 0.009 → 0.003 | One pass, including the viewer before hiding peers |
| Unchanged calendar case | 0.005 → 0.001 | 0.005 → 0.001 | Compare the affected case and its tasks only |

SmartList builds an optional alternate ID index in the existing grouping
pass. Main event, optional subevent and group subevent rows retain their
owner keys. Main event hits and misses used zero predicate calls in both
runs. A missing contact and legacy chat-ID-only hits and misses dropped
from 300 calls each to zero. A payload with only an owner and no usable
channel key can still require a predicate. All three current senders supply
a chat ID. Tests cover stale replies and unread counter propagation.

The calendar still reloads on a relevant change. The tests move the same
`case:task` card across a week and a month and check both ranges.
For one group, `patchStableRow` copied the 300 item references and one
group reference. `itemsSnapshot()` returned the array directly.
`emitRefresh` copied nothing without a listener. With a listener it produced
two 300-entry arrays for items and sources. These preserve previous snapshots.
Mounted rendering can also copy the affected group's prepared rows.

Against the original pinned build, frontend `c4e9be1c1` transferred
469,469 → 470,480 bytes in two entry requests and 1,353,806 → 1,354,933
bytes over 23 JavaScript requests across the 14 measured steps. Both
builds used gzip with the manifest primed. Warm transfers were zero.

### Scheduled jobs on 2026-12-29

Frontend `4aed2e8c1` passed 53 focused tests, including the rendered
read-only controls, cancellation, retry, delayed server replies and editor
cleanup. Local V8 coverage reached 641/641 lines and 657/657 branches in
`admin-notifications-popup.component.ts`. Template has no equivalent job
editor. The Angular estimate combines the earlier local baseline with
focused LCOV reports, replacing changed files with fresh measurements.
It totals 34,853/65,195 lines and 35,291/73,908 branches. The last Sonar
columns remain unchanged.

Compared with `3a7457f9f`, the failed-job sort key uses a single pass
over the job's history. Only the detail view needs a sorted copy.
Chrome 159 measured 300 jobs with 12 history entries each, 120 warmed
samples at each width. Both medians fell from 2.9 to 0.2 ms with the same
aggregate result. The p95 fell from 3.1 to 0.4 ms at 393 px and from 3.1
to 0.3 ms at 1320 px. This measures key calculation only.

The final build transferred 470,718 bytes in two entry requests and
1,355,975 bytes in the same 23 requests as the original pinned build
(+2,169 bytes, 0.16%). The admin step loaded one 27,557-byte script.
Warm transfers stayed at zero. The build retained the same stylesheet
budget and CommonJS warnings.

### Angular iteration review on 2026-12-29

At frontend `4aed2e8c1` the local syntax-tree scan parsed 1,164 source and
template files without syntax errors. It included 700 product files, 250
Base files, 191 Components files and 23 Template files across Angular and
its shared sources. It excluded tests, declarations, vendor code and React.
The earlier product scan covered only 608 files under `src/app`.

The inventory included 1,151 explicit loops, 625 `find` calls, 40
`findIndex` calls and 240 template loops. It also checked array operations,
spreads and calls nested in other iterations. Review focused on updates to
live lists, repeated lookups per row and work triggered by templates.
Counts describe syntax. A single pass to display all results, a binary
search and repeated scans of the same collection have different costs.
Dynamic calls and actual runtime list sizes need separate checks.

Chrome 159 measured the following controller operations against
`4aed2e8c1`. Each cell gives median milliseconds before and after the
change, from 120 warmed samples per width. The tests compared the returned
IDs, prices or totals. Times exclude DOM rendering, network requests and
WebView execution. Values below the timer resolution are shown as <0.1.

| Change and workload | 393 px | 1320 px |
| --- | ---: | ---: |
| `a0eb14c07` Prepare 300 Home pairs ten times after replacing the cards | 1.8 → 0.2 | 1.8 → 0.1 |
| Read the last Home page ten times without changes | 1.8 → <0.1 | 1.8 → <0.1 |
| Merge 50 profiles into 300 and read the snapshot, 100 times | 2.8 → 0.2 | 3.0 → 0.2 |
| `70a59f3e0` Prepare 300 supply contributions from cached profiles | 2.1 → 0.1 | 2.0 → 0.1 |
| Resolve 300 assigned fallback assets in the active context | 2.3 → 0.1 | 2.3 → 0.1 |
| `643ddcbeb` Restore 300 server slots with 300 optional entries | 1.1 → 0.1 | 1.1 → 0.1 |
| Restore the same basket using upcoming occurrences | 1.2 → 0.1 | 1.2 → 0.1 |
| Reprice 50 tickets with 50 template prices | 0.6 → <0.1 | 0.7 → <0.1 |
| Resolve a single template price 20 times | 0.3 → 0.2 | 0.3 → 0.2 |
| `55ad2a134` Deliver 20 messages to a 300-message thread | 0.5 → <0.1 | 0.5 → <0.1 |

The resource popup store owns both fallback indexes. The asset picker
still accepts only chat fallback cards. Checkout recalculates pricing
rules for each new basket. Chat edits still patch by key. A late message
now appears at its chronological position. New messages still copy the
ordered array and SmartList regroups on structural changes.

Focused runs passed 32 Home and game tests, 145 resource tests, 74
checkout tests and 144 chat tests. The HTTP game adapter, resource popup
store and message identity helper reached full local line and branch
coverage. Angular now estimates 35,103/65,143 lines and 35,502/73,884
branches using the same baseline and replacement method. These product
features have no corresponding implementation in Template.

### Angular lists and local data on 2026-12-29

The repeat scan at frontend `5cdd714c5` parsed the same 1,164 files without
syntax errors. It counted 1,139 explicit loops, 585 `find`, 37 `findIndex`,
148 `forEach` and 240 template loops. The review targeted repeated work
per row and per update. It did not establish that every remaining loop
is necessary. Paging, ordering and complete data exports still use loops.

Chrome 159 compared isolated operations against `4aed2e8c1` with 120
samples per width. The medians below are milliseconds. Event reads include
the first index build on a fresh table where indicated. The membership
check used an in-memory table and omitted contact synchronization,
persistence, rendering and network traffic. Neither width tests WebView.

| Change and workload | 393 px | 1320 px |
| --- | ---: | ---: |
| `4198ab011` Last ten of 300 tournament groups on five new snapshots | 1.1 → 0.2 | 1.0 → 0.2 |
| Update pending counts for the last group five times | 1.1 → 0.1 | 1.1 → <0.1 |
| Toggle the last group five times | 1.0 → <0.1 | 0.9 → <0.1 |
| `501ee1593` Prepare 300 pair cards from 300 profiles | 4.8 → 1.0 | 5.1 → 1.0 |
| Prepare the last ten pair cards | 0.2 → <0.1 | 0.2 → <0.1 |
| `ffd3c2763` Map 300 participants and 300 recommendations | 0.9 → 0.2 | 0.9 → 0.2 |
| `5cdd714c5` First lookup among 300 events | 0.3 → <0.1 | 0.2 → <0.1 |
| Repeat lookup on the same table | 0.2 → <0.1 | 0.2 → <0.1 |
| Synchronize 300 membership records among 300 events | 2.4 → 0.1 | 2.4 → 0.1 |

Focused runs passed 113 tournament and subevent tests, 24 rating tests,
65 case and chat tests and 63 event tests. The suites overlap. They cover
parent badge deltas, stale updates, separate quotation rooms, the owner
copy selected on ties and removal of a slot without affecting another
parent. Template has no equivalent feature implementations.

The MyScoutee home route uses its own event chat. Template uses the Base
member page. Both message lists use reverse append. The SmartList manual
prepend fallback still checks DOM anchors, but neither chat calls it.
In Base `member/components/chat/chat.component.ts`, actions and reactions
search the loaded thread and receipts rebuild it. Base's message and
channel keys already match the IDs used by SmartList. The shared Base
implementation was inspected only. Its remaining work is tracked with
the Template frontend.

After the clean production build, Chrome module preloads used the
startup manifests and gzip level 6 on both sides. No step added a request.
The 18 steps add tournament groups, supplies, asset exploration and asset
details to the earlier 14. The extra bytes at entry remain a cost even
though the complete set of 90 scripts shrank by 915 uncompressed bytes.
The existing style budget and CommonJS warnings remain.

| JavaScript transfer | Requests | Before (bytes) | After (bytes) |
| --- | ---: | ---: | ---: |
| Entry | 2 | 470,718 | 471,358 |
| Home after entry | 5 | 540,680 | 540,493 |
| First 14 steps | 23 | 1,355,975 | 1,356,377 |
| All 18 steps | 27 | 1,468,941 | 1,469,348 |
| Warm repeat, all steps | 0 network | 0 | 0 |

Replacing the focused LCOV reports gives an estimated 35,527/65,241
lines and 35,852/73,898 branches in MyScoutee Angular. A focused report
can miss paths covered by other suites. Sonar has not been rerun.

### Tournament groups and community case models on 2026-12-29

Frontend `f2a451f55` and `540d35d98` passed 166 targeted tests. Local
coverage reached 795/795 lines and 854/854 branches across the tournament
popup and converter and the community case entity and mapper. The run
included the parent subevents tests. The generated Escape host binding
was still reported as an uncovered function despite the keyboard test.
The local product estimate is 35,799/65,243 lines and 36,242/73,858 branches.

Replacing the popup now clears the group and score drafts. A missing
stage selection is restored before retrying a load. An obsolete stage
cannot publish a zero count. The tests cover the parent counter on
duplicate deltas and late responses. Template has no tournament popup.

Opening the score editor and resetting it 100 times with 300 roster
members took 0.5 → <0.1 ms at 393 px and 0.3 → <0.1 ms at 1320 px
against `f2a451f55`. The same Chrome 159 setup measured 120 samples per
width without rendering. The popup now reads the existing roster.
The last-page check against `4aed2e8c1` repeated at 1.1 → 0.3 and
1.4 → 0.2 ms. Five pending updates took 1.1 → 0.1 ms at both widths.

### Resource assignments and supply contributions on 2026-12-29

Frontend `b349f1204` and `cb6fe1944` keep the viewer's assignment
payload separate from the quantities displayed across all contributors.
The parent and the contribution popup read the same totals from the
resource store. A saved quantity is validated before patching SmartList.
Old confirmations and responses cannot edit a replacement popup. Tests
cover the next parent save, failed saves, retry, cancellation, ownership
and publication of changed parent counters. Template has no equivalent
resource popup or store.

All 171 targeted tests passed across the five resource, explore, supply,
asset and store suites. Local V8 coverage reached 254/254 lines and
240/240 branches in the contribution popup, 241/241 and 109/109 in the
store. The rolling product estimate is 36,070/65,216 lines and
36,461/73,792 branches. Sonar has not been rerun.

Headless Chrome 159 measured the controller and store without rendering,
using 120 alternating samples per version and width. Times are medians
in milliseconds. Fresh inputs invalidate the totals before each sample.

| Operation with 300 cards | Baseline | 393 px | 1320 px |
| --- | --- | --- | --- |
| Resource cards and capacities, fresh inputs | `540d35d98` | 5.9 → 0.2 | 5.8 → 0.2 |
| Resource cards and capacities, unchanged inputs | `540d35d98` | 5.6 → 0.2 | 5.7 → 0.1 |
| Replace one visible resource state | `540d35d98` | 0.3 → <0.1 | 0.3 → <0.1 |
| Supply fallback capacities, fresh inputs | `b349f1204` | 0.1 → 0.1 | 0.1 → 0.2 |
| Supply fallback capacities, unchanged inputs | `b349f1204` | 0.2 → 0.1 | 0.2 → 0.1 |

The fresh desktop fallback included the first aggregation across owners
and took one additional timer tick. Complete server metrics skip that
calculation. The resource test checked 600 supplied units and capacity
300–3000. The fallback test checked 300 units and a maximum of 3000.

### Asset owner lookup and Home filtering on 2026-12-29

Frontend `91a08e5d7` requests one owner through the existing game adapter.
The local implementation checks workspace, blocking and profile visibility
before mapping the record. Asset checkout tracks the original viewer,
event, group and stage. A late response cannot populate another checkout.
Frontend `76a11511a` reuses the Home workspace index for social search,
checks preferences once per participant and ranks each unseen candidate
once per request. These product workflows have no Template equivalent.

The resource and explore suites passed 143 tests. The three game service
suites passed 14 tests before the local query change. The local service,
Home filters, user and contact repositories then passed 45 tests.
The HTTP and local adapters cover 62/62 and 213/213 lines, 99/99 and
226/226 branches respectively. The rolling product estimate is
36,189/65,196 lines and 36,607/73,782 branches.

Headless Chrome 159 medians in milliseconds for 120 alternating samples
per build and width, without DOM work or network latency. The query
measurements used in-memory repository fixtures and a page size of ten.

| Operation | Baseline | 393 px | 1320 px |
| --- | --- | --- | --- |
| Resolve 300 owner profiles from the HTTP cache | `cb6fe1944` | 0.1 → <0.1 | 0.2 → <0.1 |
| Local search on both sides of 300 pairs | `91a08e5d7` | 0.2 → 0.1 | 0.2 → 0.1 |
| Local ranking of 300 candidates | `91a08e5d7` | 0.5 → 0.2 | 0.5 → 0.1 |

### Home stack reads and production transfer on 2026-12-29

Frontend `f5645d8c7` keeps the seen identifiers and loaded cards indexed
between pages. Home reads the existing stack without rebuilding the sets.
Rating changes preserve the loaded positions. The local adapter already
starts at the first unseen result when exclusions are supplied. A reset
discards a late page and teardown cancels all rating timers. Template
has no equivalent Home stack.

The GameService and Home user suites passed 13 tests. GameService covered
196/196 lines and 199/199 branches, bringing all three game service files
to 471/471 lines and 524/524 branches in targeted V8 runs. The product
estimate is 36,231/65,147 lines and 36,665/73,753 branches.

Headless Chrome 159 measured 120 alternating samples per build at each
width, using the service with a prepared page response. At both 393 and
1320 px, 100 reads of a 300-card stack took 1.0 → <0.1 ms median versus
`76a11511a`. Appending ten pairs to the stack took 0.1 → <0.1 ms.

The isolated production build used the same lock and cached packages.
Chrome repeated the 18 JavaScript load steps with 27 requests, no
additional request on any step and zero warm transfer in all three runs.
Numbers below are transfer bytes including HTTP overhead.

| Build | Entry | Home | Through admin | All 18 steps |
| --- | ---: | ---: | ---: | ---: |
| `4aed2e8c1` | 470,718 | 540,680 | 1,355,975 | 1,468,941 |
| `5cdd714c5` | 471,358 | 540,493 | 1,356,377 | 1,469,348 |
| `f5645d8c7` | 470,732 | 541,271 | 1,356,452 | 1,468,756 |

Home grew by 778 bytes since the second run. The whole sequence shrank by
592 bytes. The latest 90 JavaScript files total 14,766,018 bytes before
compression. The build retained stylesheet budget and CommonJS warnings.

### MSC-146 asset updates on 2026-12-29

Angular commits e9388852c, a6adc1470 and ad139136f. Product-only asset popup, editor and resource store paths originate in 150a33d29. Template has no matching asset flow. The two popup consumers retain their own quantities, request IDs and save APIs.

| Operation | Previous work | Current work | Chrome 393 px median | Chrome 1320 px median |
| --- | --- | --- | --- | --- |
| Reconcile 300 already assigned supplies | Resolve all assignments per card | Resolve settings once per type and reconcile existing and assigned positions | 11.9 → 0.4 ms | 11.9 → 0.4 ms |
| 21 updates of one card out of 300 | Clone the full collection per edit | Reuse indexed positions and unchanged card references, copy the array once per changed snapshot | 4.3 → <0.1 ms | 4.4 → 0.1 ms |
| Ten visible edits and state notifications, 18 loaded out of 300 | Sort and serialize all assets and requests | Send the changed key to SmartList for a stable sort position | 0.8 → <0.1 ms | 0.8 → <0.1 ms |

Headless Chrome 159, isolated methods. First two comparisons against e9388852c use 12 samples per case. The third compares a6adc1470 with ad139136f using 120 samples and a minimal list adapter. Timings exclude rendering, network and WebView. A new snapshot rebuilds the index on first lookup. Sorting and visible prefix replacement still apply to structural, coalesced or pending-filter changes. Server totals take precedence per category with local fallback for missing metrics.

Six resource suites passed 226 tests, then the focused asset suite passed 15 including editor save, partial totals and exactly one outward pending delta. The rolling local LCOV estimate is 36,394 of 65,103 lines and 36,780 of 73,729 branches.

### MSC-146 asset editor, checkout and routes on 2026-12-29

Frontend b6210e962, ec94b6464 and 1f16c22ca. The product paths share the implementation imported in 150a33d29. Template has no equivalent asset editor. The asset holder may supply a route for an assignment, while the event and explore popups keep the saved route. Runtime limits and assignment settings now share AssetCardBuilder. The editor keeps its original colors and updates only the changed field.

Nine focused Angular suites passed 260 tests. AssetStore reached 394/394 lines and 250/250 branches, AssetEditorPopupComponent 319/319 and 372/372. Tests include original popup creation, a separate review/payment template test with stubbed children, stale success and failure after a new draft, read-only fields, quantity bounds, late events, policy flags, duplicate routes and counter delivery. The rolling application estimate is 36,744/65,028 lines and 37,215/73,604 branches.

Headless Chrome 159 measured 120 samples per case at 393 and 1320 px. Compared with ad139136f, 100 route/quantity echoes and 100 category/image pairs each stayed below 0.1 ms median per batch after removing an intermediate full form copy. Compared with b6210e962 the 300 short route normalizations stayed at 0.1 ms and ten 300-stop deduplication runs fell from 0.5 to 0.1 ms. These are isolated JavaScript measurements.

The staged production build retained the existing style budget and CommonJS warnings. Across the same 18 lazy-loading steps, cold JavaScript transfer in Chrome changed from 1,468,756 bytes at f5645d8c7 to 1,468,271, with 27 requests and zero warm transfer in both runs. Entry grew by 347 bytes and Home by 435 bytes. Resource dropped by 521 bytes and assets by 599 bytes. No additional entry or Home request was made.

### MSC-146 Angular resource menus and legacy request identities on 2026-12-29

The two resource popups share the reactive user index for legacy requests missing an ID. The first matching initials still take precedence over a name. The card converter now indexes fallback assets once for a batch and resolves the viewer's request once per card. A comparison of 12,288 menu combinations with the previous converter matched at both viewport sizes. The ActivityUtils checks also exposed a paste offset at the opening HTML delimiter. Pasting before the tag now preserves markup while attributes still accept plain text.

Focused runs passed 184 resource and utility checks, 35 utility and editor checks and 80 converter and popup checks (overlapping suites). ActivityUtils covered 188/188 lines and 206/206 branches. The resource info card converter covered 77/77 and 111/111. The local cumulative estimate is 36,758/65,010 lines and 37,264/73,574 branches. The template has no equivalent product popup, converter or editor implementation.

Headless Chrome 159 medians in ms for 120 samples, 393 px / 1320 px. These isolate the methods and exclude rendering. The legacy fixture uses a directory adapter.

| Operation | Before | After |
| --- | --- | --- |
| 300 legacy requests among 300 profiles, warm | 1.4 / 1.3 | <0.1 / <0.1 |
| Same with replaced directory | 0.9 / 0.8 | 0.1 / <0.1 |
| Ten request count reads | 0.5 / 0.4 | 0.1 / 0.1 |
| 300 cards with eight requests each, fallback source | 2.6 / 2.6 | 0.3 / 0.2 |
| Same with indexed source | 0.5 / 0.5 | 0.2 / 0.2 |

### MSC-146 asset discovery and initial policy selection on 2026-12-29

Angular Asset Explore resolves assigned IDs once per type on save, keeps only assigned fallback cards, copies scoped booking data once and preserves unchanged card groups on local refresh. Stable detail responses now use the SmartList row key. Availability, price, policy count, title and owner changes that affect the current ordering retain the ordered page refresh. A 300-card regression test observes two availability checks for a stable update, one for each version of the row. Sharing reads four card fields directly. Tests verify independent bookings, supply counts and pending member propagation.

Five policy selection sites introduced with the Angular resource popups at 150a33d29 shared the same requirement. The builder keeps required policies first, trims IDs before deduplication and retains only current optional choices. The submit-time validation remains separate. The template has no equivalent asset workflow.

Chrome 159 (120 samples per width, 393 and 1320 px) gave the same medians at both sizes. For 300 cards with eight requests each, building a save payload went from 0.4 to 0.3 ms and capacity calculation from 0.3 to 0.2 ms. With a list adapter, 20 stable detail updates went from 0.2 to <0.1 ms and 300 share projections from 0.1 to <0.1 ms. These measurements exclude SmartList internals and DOM rendering.

The latest three focused suites passed 168 tests. The local estimate is 36,768/65,006 lines and 37,265/73,535 branches.

### MSC-146 asset API and snapshot consistency on 2026-12-29

The HTTP adapter now rejects unrelated asset IDs before publishing details or applying ownership, request or manager responses. The local repository already checked the detail key. Concurrent list readers share the failure fallback and still receive separate results. HTTP availability rows now retain revokeManager using the contract actions, consistent with the local mapper and the popup tests at b4d0eac39. Cancelled stats requests propagate cancellation like occupancy requests.

Request menu arrays and accepted policy IDs are isolated in cloned cards. Comparisons now notice menu, booking, inventory and payment changes while skipping redundant copies of normalized snapshots. The asset contracts and initial adapter came from 150a33d29. The template has no equivalent asset workflow.

The four focused HTTP, availability, Explore and builder suites passed 157 checks. The expanded HTTP suite passed 18 checks with 243/243 lines and 419/419 branches. Asset contracts and store passed 22 checks with 76/76 lines and 267/267 branches in the contract file. Local cumulative estimate 37,073/65,004 lines and 37,931/73,525 branches.

Chrome 159 method medians for 120 samples at 393 / 1320 px, excluding network and rendering. With the same DTO implementation on both sides and an in-memory HTTP response, reading 300 cards with eight requests each improved from 1.1 / 1.1 to 0.9 / 0.9 ms. Reading a detail with 300 requests went from 0.1 / 0.2 to 0.1 / 0.1 ms. Five comparisons of equivalent 300-card lists went from 0.8 / 0.8 to 0.2 / 0.2 ms.

### MSC-146 asset transport and basket results on 2026-12-29

The existing ActivityEventDetailDTO basket helper now aggregates once without a temporary array. Explore drafts and local asset pages retain pending for empty baskets while the contract still returns null. All three implementations at 150a33d29 agreed on nonempty results. The local adapter only loads the previous membership snapshot when the departing member manages the asset. The template does not have the product-level asset service or Explore popup.

The adapter and Event Explore run passed 34 tests. Shared AssetsService covered 46/46 lines and 37/37 branches and LocalAssetsService 81/81 and 59/59. The estimated total is 37,181/65,001 lines and 38,008/73,513 branches.

The production build at 0cccef816 passed with existing stylesheet budgets and CommonJS warnings. The isolated Chrome run through 18 steps retained 27 JS requests and no warm transfer. Compared with 1f16c22ca the cold transfer changed from 1,468,271 to 1,467,559 bytes. Entry rose by 180 bytes, Home fell by 370, Resource by 220 and Asset Explore by 271.

### MSC-146 asset checkout and stage assignments on 2026-12-29

Policy activation now uses the asset contract shared by detail and summary cards. The editor, builder, contract and HTTP suites passed 67 tests with 451/451 lines and 965/965 branches in the three measured files. Asset Explore keeps service chats and checkout callbacks scoped to their original actor and event, preserves unchanged payment reviews and keeps a retryable draft when error reporting fails. The borrow payload keeps the original assignment order and pending counter and counts only bookings for this event.

Asset, Resource and Asset Explore now replace the viewer's assignment data through SubEventResourcePopupStore. The old prefix sweep could delete another stage's contributions. The store now keys supplies by stage and asset independently, with shared totals additionally keyed by owner. Tests cover overlapping IDs, deletion, stale replies and retained quantities. These product popups and the resource store have no equivalent in the template. The latest six suites passed 262 tests. The store reached 255/255 lines and 115/115 branches, Asset Explore 1,026/1,026 and 908/969. The cumulative local estimate is 37,218/64,959 lines and 38,114/73,425 branches.

Chrome 159 method medians over 120 samples at 393 / 1320 px, without rendering or network. Saving a borrow among 300 cards remained 0.3 / 0.3 ms. Against 4a9aa45e7, applying 50 single-item stage updates with 300 unrelated assignments cached fell from 0.6 / 0.6 to 0.1 / 0.1 ms. A full replacement of 300 supplies remained 0.2 / 0.1 ms. The latter two comparisons isolate the popup assignment update with visible-state publication stubbed.

### MSC-146 asset draft reconciliation and payment review on 2026-12-29

AssetBorrowDraftStore looks up the returned page by key and publishes and persists once if any drafts were removed. The store rebuilds keys from stored values on load, so old saves remain readable. Viewer, stage and card IDs can contain separators without colliding. Tests include blocked local storage and an interrupted payment. The initial implementation was introduced in 150a33d29. The template has no asset checkout store or related outlet.

Asset Explore checks the original owner, event, stage and viewer before publishing a returned assignment. An updated booking window or changed policy selection returns a resumed checkout to review. The previous owner's payment is not applied after a transfer. Resource and Explore now share policy handling, including the policy count on a summary card. The assignment store supplies the resolved asset to both Explore and the contributions popup.

| Focused suite | Lines | Branches |
| --- | ---: | ---: |
| AssetBorrowDraftStore | 70/70 | 100/100 |
| AssetCardBuilder | 147/147 | 301/301 |
| EventResourceAssetExploreComponent | 1,006/1,006 | 929/929 |
| EventSupplyContributionsPopupComponent | 248/248 | 234/234 |
| SubEventResourcePopupStore | 258/258 | 117/117 |

The overlapping runs passed 130 draft and Explore cases, 211 policy and resource cases, then 289 cases in six suites. Cumulative local estimate 37,207/64,939 lines and 38,161/73,372 branches.

Chrome 159 medians over 120 samples at 393 / 1320 px. Applying a page deleting 20 of 300 stored drafts in isolated browser storage took 5.0 / 5.1 ms before and 0.5 / 0.2 ms after. Twenty unchanged checks went from 0.2 / 0.2 to 0.1 / 0.1 ms. Five borrow payload saves with 300 cards and eight requests each improved from 1.5 / 1.5 to 1.4 / 1.4 ms. Their p95 was 1.7 / 2.6 before and 1.7 / 2.7 after.

The isolated production build at 335200f8e passed with existing stylesheet budget and CommonJS warnings. Across 18 steps the cold JS transfer fell from 1,467,559 bytes at 0cccef816 to 1,465,983 bytes, including 532 fewer for Home and 479 fewer for Asset Explore. Requests remained at 27 with zero warm transfer.

### MSC-146 stage resource links and request handling on 2026-12-29

The Angular resource popup uses the current stage's assignment keys for membership updates. An asset link selects its first booking. A chat link to an individual booking selects that card. The active filter, summary and list share the same computed cards. SmartList keeps its existing card ID for rendering and paging. The popup also needs links to assignments outside loaded pages.

Request indexes are created on demand per request array and scope. The name directory is consulted for legacy entries. The indexed version matched all 56,448 scope comparisons. The shared editor load retains the respective owner and viewer lookups. A response from a previous group, editor or viewer cannot open an unrelated chat or apply an outdated set of policies. These product flows have no matching Template popup. The builder reached 277/277 lines and 413/413 branches in 269 focused checks. The final 92 popup checks cover 1,231/1,294 lines and 1,425/1,677 branches. Local Angular estimate at e747713f6 is 37,267/64,954 lines and 38,277/73,361 branches.

Chrome 159 method medians in ms over 120 samples at 393 / 1320 px. The request comparison starts at 335200f8e and the card comparison at 16c47d934. The card tests use 300 transport cards with fixed member counts and routes. They isolate lookup and calculation costs, excluding rendering, persistence and network calls.

| Work per sample | Before | After |
| --- | ---: | ---: |
| 20 first lookups in fresh arrays of 300 requests | 0.5 / 0.5 | 0.3 / 0.3 |
| 20 lookups in one loaded request array | 0.4 / 0.4 | <0.1 / <0.1 |
| 5 fresh stage lists | 0.2 / 0.2 | 0.2 / 0.2 |
| 5 stage lists with filter counts and summary | 0.7 / 0.7 | 0.2 / 0.3 |
| 5 chat launches with the same counts and summary | 0.7 / 0.7 | 0.3 / 0.3 |
| 20 chat links to the last 20 cards | 0.9 / 0.9 | <0.1 / <0.1 |
| 20 membership lookups on the last card | 0.8 / 0.8 | <0.1 / <0.1 |

The eager request index increased the first lookup batch to 0.7 ms and was replaced. Cold request p95 varied across runs, most recently 1.2 / 0.8 before and 1.3 / 1.2 after. Building an extra ID index on every stage initially raised five list preparations to 0.4 ms. Limiting the generated card key to chat restored the stage baseline.

### MSC-146 stage saves and polled member rows on 2026-12-29

Stage resource writes keep the initiating viewer and reject empty or mismatched route replies. A removal confirmation expires with the stage even when the same stage is reopened. A save resolves each assignment list once and retains stage-specific policy and capacity data. The member roster supplies the parent with accepted and pending totals. Participant capacity still excludes organizer-only entries.

For polled event and community members the roster caches ID positions and known revisions. With unchanged membership, updated rows use SmartList.patchVisibleItemByKey for loaded IDs. Other IDs update the cache and counts. Copies of the member and revision arrays isolate outstanding requests. A changed viewer entry refreshes permissions. Insertions, removals and ambiguous keys retain the ordered page rebuild. The pending filter still reloads. The Template has no corresponding member or stage resource popup.

Chrome 159 method medians in ms at 393 / 1320 px over 120 samples. The member tests stub SmartList rendering and service responses. The catalog check uses the HTTP cache's real cloning code. The poll test has 300 members and the status test uses a loaded page of 16.

| Operation | Baseline | Before | After |
| --- | --- | ---: | ---: |
| 3 saves of 300 owned assignments | 7ced4e462 | 0.3 / 0.3 | 0.3 / 0.2 |
| 3 saves of 300 fallback cards with 8 requests each | 7ced4e462 | 1.0 / 1.0 | 0.6 / 0.6 |
| 299 report permission checks | 2d5f1e766 | 0.2 / 0.2 | <0.1 / <0.1 |
| 50 asset member changes | 2d5f1e766 | 1.0 / 1.0 | 0.1 / 0.1 |
| 5 reopens with 300 loaded assets | 2d5f1e766 | 0.6 / 0.6 | <0.1 / <0.1 |
| 100 unchanged poll snapshots | d9360bd33 | 0.2 / 0.2 | <0.1 / <0.1 |
| 50 single-member poll updates | d9360bd33 | 0.8 / 0.8 | 0.1 / 0.1 |

The four-suite run passed 129 checks, followed by 32 passing member checks after adding polling cases. Local estimate at d2d4a5532 is 37,362/64,987 lines and 38,409/73,404 branches. The production build passed with existing stylesheet budget and CommonJS warnings. Across the original 18 steps, Chrome transferred 1,466,548 bytes cold, up 565 from 335200f8e, with 27 requests and no warm transfer. The nineteenth step loads the member popup on demand in one request. It rose from 24,146 bytes at 5cdd714c5 to 24,794. Across all 19 steps, the pre-audit total of 1,493,076 bytes became 1,491,342 with 28 requests and zero warm transfer.

### MSC-146 asset reservations on 2026-12-29

Frontend e1bc71b3f checks the viewer and current dialog across leave confirmation, authorization and takeover payment completion. The tests simulate provider responses. Frontend 90c034943 keeps reservation publication asynchronous as in db0407ab1 and replaces the detail read and full asset save from c28ad3858 with the request update already used by the assets popup since c7052395a. The Go handler and local assets repository support this operation. Both popups retain their own quantities, time separators and request identifiers. The common store applies replies only to unchanged cards for the active owner and restores failed reservations for retry. The template has no equivalent asset workflow.

Chrome 159 headless with 300 supply assignments, 120 warmed samples per case, measured client work with simulated persistence, excluding rendering and network. Medians in milliseconds at 393 / 1320 px against e1bc71b3f.

| Assignment change | Before | After | Detail reads | Request or asset writes |
| --- | ---: | ---: | ---: | ---: |
| None | 1.0 / 1.0 | 0.2 / 0.2 | 0 → 0 | 0 → 0 |
| All 300 | 1.6 / 1.6 | 0.7 / 0.7 | 300 → 0 | 300 → 300 |

Six suites passed 198 checks. The focused builder rerun passed all 37 checks including a missing manual request ID. ActivityResourceBuilder covered 283/283 lines and 423/423 branches. AssetStore covered 411/411 lines and 260/260 branches. The rolling local Angular estimate reached 37,413/64,991 lines and 38,451/73,390 branches.

### MSC-146 asset basket paging and chat snapshots on 2026-12-29

Frontend 1303a0d83 keeps SmartList page boundaries fixed while toggling draft selections. Before and after ad139136f, changing the sort order in memory without a matching page reload could repeat a card or miss the next one. RowView still renders live selection signals. AssetStore uses typed key positions for the basket menu. The draft retains contributions by key. Empty, unrelated and stale replies cannot replace the current assignments or update the parent counters. The four targeted suites passed 156 checks.

The chat test failed on 1303a0d83 when saving supplies dropped the van's detailed description, route, topics and policies in the popup. Frontend 353a9683b replaces the summary conversion inherited from 54f232e55f with the detailed resource projection introduced in 70206d341c. Both popups apply the response through SubEventResourcePopupStore. The assignment basket still clears fallback cards for standalone sub-event assignments. Chat preserves detail and shows bookings for the active event and stage. The template has no equivalent. Three suites passed 150 checks, including the failing example. The resource store covered 276/276 lines and 130/130 branches, the asset store 416/416 and 264/264. The rolling local estimate reached 37,518/64,953 lines and 38,532/73,354 branches.

Chrome 159 headless, client logic without rendering or network, 300 cards, 120 warmed samples. Median milliseconds at 393 / 1320 px.

| Operation | Baseline | Before | After |
| --- | --- | ---: | ---: |
| 10 menu refreshes with three selected cards | 90c034943 | 0.7 / 0.7 | <0.1 / <0.1 |
| 10 list projections after draft toggles | 90c034943 | 0.2 / 0.2 | <0.1 / <0.1 |
| Prepare 299 retained supply assignments | 90c034943 | 0.2 / 0.3 | 0.1 / 0.1 |
| Apply a response with one fallback card | 1303a0d83 | 0.1 / 0.2 | <0.1 / <0.1 |
| Apply 300 fallback cards with 8 requests each | 1303a0d83 | 0.6 / 0.4 | 0.2 / 0.2 |

### MSC-146 asset loading, stock and permissions on 2026-12-29

Frontend 3fdc1de3a shares concurrent catalog loads for the same viewer and owner and protects newer edits. AssetStore covered 429/429 lines and 276/276 branches in 152 targeted checks. Frontend 82c41ee56 skips assignment reads for ordinary membership changes, keeps parent counter deltas and reuses the event scope for member navigation. The resource popup reached 1,232/1,232 lines and 1,475/1,620 branches in 119 checks.

Frontend 693841a83 brings the stock calculations from 54f232e55f, 2b12f1905d, 312cf3c146 and c7052395a7 into PricingBuilder. Live availability and local reservations retain different rules for missing dates and deleted bookings. Fixed prices skip reservation checks. All 2,880 comparison cases matched the previous results. Three suites passed 156 checks. Asset Explore covered 1,000/1,000 lines and 918/918 branches.

Frontend bd015f246 reuses the database indexes on hydration and writes. It looks up individual asset cards by ID and sorts Explore once after filtering owners. The four focused suites passed 31 checks. Frontend f341fe5a5 scopes permissions to one asset on each member snapshot. It retains duplicate legacy records for role changes and checks the event, stage and request IDs before resolving legacy names. Tests cover role revocation, release, transfer and an unrelated manager record. Twelve suites passed 141 checks. Record collection covered 52/52 lines and 77/77 branches. The rolling Angular estimate is 37,785/64,916 lines and 38,867/73,337 branches. The focused run replaced earlier database coverage with the subset exercised here. The template has no equivalent asset repository or pricing builder.

Chrome 159 headless, median milliseconds at 393 / 1320 px, 120 warmed samples with 300 records. These measurements isolate client logic. Page and lookup measurements stubbed owner visibility, affinity, stock and DTO conversion. Fresh permission checks replaced the member snapshot each time.

| Operation | Baseline | Before | After |
| --- | --- | ---: | ---: |
| 5 fixed prices | 82c41ee56 | 1.0 / 1.0 | <0.1 / <0.1 |
| 5 demand prices with 400 units | 82c41ee56 | 1.0 / 1.0 | 0.5 / 0.5 |
| 5 availability checks with two units | 82c41ee56 | 0.9 / 0.9 | <0.1 / <0.1 |
| 5 owner index updates | 693841a83 | 0.3 / 0.3 | 0.1 / 0.1 |
| 5 visible card lookups | 693841a83 | 0.7 / 0.7 | <0.1 / <0.1 |
| 5 page projections | 693841a83 | 0.6 / 0.6 | 0.2 / 0.2 |
| 20 fresh permission checks | bd015f246 | 0.3 / 0.3 | 0.3 / 0.3 |
| 20 repeated permission checks | bd015f246 | 0.3 / 0.3 | <0.1 / <0.1 |

Production build passed with existing stylesheet and CommonJS warnings. Across 19 steps, cold JS transfer increased by 1,110 bytes from d2d4a5532 to 1,492,452 bytes, 624 below the pre-audit baseline. Home grew by 2,568 bytes, assets shrank by 864 and resources by 569. Chrome still made 28 requests with zero warm transfer.

### MSC-146 pricing menus and slot selections on 2026-12-29

Frontend 3e977fd14 uses one slot catalog per pricing configuration. Rules keep the first occurrence of each selected ID and retain the established all-slots fallback for retired selections. Frontend 454ff1f72 builds menu choices in the existing editor outlet only when opened. It shares price parsing between the editor and slot panel. A trigger can no longer edit a replacement row. The menu dispatcher's rectangle refresh replaced the active object and lost a pending slot selection for both time and demand rules. Both tests reproduced this failure before the fix. The editor now keeps the open selection across repositioning and discards uncommitted changes on close. The original implementation dates to 150a33d29. No template counterpart was found.

Chrome 159 headless, 120 warmed samples, median milliseconds at 393 / 1320 px. The catalog comparison against f341fe5a5 matched 900 combinations in both viewports. The panel comparison against 3e977fd14 used 300 slots and 150 overrides. A price edit no longer allocates 22,650 menu entries. Opening one menu produces 151 choices. These measurements exclude painting and network. Rebinding passes the emitted snapshot back to the panel without running the parent form.

| Operation | Before | After |
| --- | ---: | ---: |
| 10 normalizations with selected slots | 1.1 / 1.1 | 0.2 / 0.2 |
| 10 normalizations with slots disabled | 0.8 / 0.8 | <0.1 / <0.1 |
| One price edit | 0.8 / 0.9 | <0.1 / <0.1 |
| Price edit and open one menu | 0.7 / 0.8 | <0.1 / <0.1 |
| Price edit and rebind | 1.5 / 1.5 | 0.1 / 0.1 |

Three suites passed 31 checks. PricingBuilder covered 351/351 lines and 557/557 branches, PricingSlotPanel 82/82 and 64/64. The local Angular estimate reached 38,018/64,904 lines and 39,171/73,280 branches. The production build passed with existing warnings. Across 19 steps, cold JS transfer fell by 746 bytes from f341fe5a5 to 1,491,706 bytes. Entry fell by 261 bytes and Home by 528. There were 28 requests and zero warm transfer.

### MSC-146 Angular pricing controls and previews on 2026-12-29

Frontend a514c1713 fixed two failures in the editor inherited from 150a33d29. Angular disabled the control but left the amount editable. A delayed save from a closed popup also changed the form from 10 to 99. The form now applies its lock to all nested inputs and checks the active popup owner on each save. Each opening gets its own ID. Tests cover reopening, owner changes, invalid bounds and disabled controls.

The draft compares edits with the original snapshot. The editor calculates billing totals while preparing the runtime rows. Frontend 779e23b7a collects the first priced slot, count and two examples while normalizing overrides, skipping retired duplicate handlers. Only the first occurrence of an override ID counts. Zero is a valid price. The template has no equivalent. The four targeted suites passed 61 checks. The measured files covered 1,200/1,200 lines and 1,306/1,306 branches, including 765/765 and 681/681 in PricingEditorInputComponent. V8 recorded 296/296 functions and 1,256/1,257 statements. The rolling Angular estimate reached 38,372/64,867 lines and 39,569/73,224 branches.

Chrome 159 headless, median milliseconds at 393 / 1320 px, 120 warmed samples. The opening and edit measurements isolate draft handling. Preview checks compare client computations without rendering. Eight billing comparisons and 128 slot comparisons matched the previous output in both viewports.

| Operation | Baseline | Before | After |
| --- | --- | ---: | ---: |
| Open a draft with 300 overrides | 454ff1f72 | 0.2 / 0.1 | <0.1 / <0.1 |
| Edit draft with 300 overrides | 454ff1f72 | 0.1 / 0.1 | 0.1 / 0.1 |
| 5 previews with 300 billing lines | 454ff1f72 | 0.6 / 0.6 | 0.6 / 0.5 |
| 10 normalizations and summaries with all 300 slots priced | a514c1713 | 0.4 / 0.4 | 0.4 / 0.4 |
| Same with only the final slot priced | a514c1713 | 0.4 / 0.4 | 0.4 / 0.3 |

Production build passed with existing warnings. Across 19 steps, cold JS transfer fell by 1,511 bytes from 454ff1f72 to 1,490,195 bytes. Entry rose by 179 bytes and Home fell by 1,656. Chrome made 28 requests with zero warm transfer.

### MSC-146 event drafts, schedules and checkout on 2026-12-29

| Frontend | Change | Verification |
| --- | --- | --- |
| c373e0b62 | Editing the draft quantity threshold or discount also changed the original. The shared pricing copy now isolates quantity rules in the DTO and both pricing and asset builders. | 125 tests in 10 suites. PricingBuilder 346/346 lines and 545/545 branches. The pricing contract and both seed builders also reached 100% in this run. |
| a2660eb05 | The original 16:45 start failed its own fortnightly rule. Events, seeds and UTC appointments now use one calendar rule that skips intervening days. | Tested the start day, both boundaries, DST, month ends and leap days in Europe/Bratislava. |
| 9f3984760 | The editor retains chronological stops and the first stage positions across location edits. Draft changes copy the array once and replace only changed stages. | 300 stages, ties, duplicate IDs, a replacement draft and read-only state. |
| a4107a2b7 | A null checkout item crashed the fallback price breakdown. Only valid entries contribute. Explicit quotes and different item and basket currencies are preserved. The DTO uses the shared Components date utilities. | 174 tests in 14 suites. The activity contract covered 360/360 lines and 519/519 branches. |

History shows a missing copy after 9711db97f introduced quantity rules in the builders. The recurrence paths originated in 558a7beb0, 9609bd655 and db4efd341. The UTC appointment requirement from 96ea22af1 remains distinct. Components 63e06e9 provides the cached date formats. No matching product implementation was found in Template or Base, including the former Template activity contract. The local Angular estimate reached 38,466/64,806 lines and 39,751/73,079 branches.

Chrome 159 headless medians in ms for 393 / 1320 px, 120 samples per viewport and variant. These isolate the client calculations without rendering.

| Operation | Baseline | Before | After |
| --- | --- | ---: | ---: |
| 10 monthly schedules over ten years | c373e0b62 | 6.0 / 6.1 | 0.5 / 0.5 |
| 10 annual schedules over ten years | c373e0b62 | 2.4 / 2.5 | <0.1 / <0.1 |
| 100 date and time labels | c373e0b62 | 9.3 / 9.4 | 0.2 / 0.2 |
| 10 route reads with 300 stages | a2660eb05 | 0.8 / 0.8 | <0.1 / <0.1 |
| 10 location edits and route reads with 300 stages | a2660eb05 | 1.4 / 1.4 | <0.1 / <0.1 |
| 10 copies with 300 items and 600 derived price rows | 9f3984760 | 0.6 / 0.6 | 0.5 / 0.5 |
| Same with explicit totals | 9f3984760 | 0.3 / 0.3 | 0.3 / 0.3 |

Production built with existing warnings. Across 19 steps, cold JS transfer increased by 613 bytes from 779e23b7a to 1,490,808 bytes, including 66 bytes at entry and 521 at Home. Requests remained at 28 with zero warm transfer.

### MSC-146 asset ticket lists and check-in on 2026-12-29

| Frontend | Scope | Result |
| --- | --- | --- |
| 7d71728f6 | Local ticket reads, validation and counters | Reuse the event index and member owner buckets already maintained by WorkspaceMemoryDb. Index active tickets by profile, account and event, retaining the holder and creator copy preference. Unchanged tickets and counters skip the write. |
| 7573825ec | SmartList ticket polling, offline pages, card labels and service routing | Share the sorted positions, revision and expiry calculation. Preserve known tickets when an offline page is incomplete. Keep explicit server revisions and include workspace changes in locally generated revisions. Project tickets directly from event fields. The HTTP adapter no longer imports the local mapper. |

Three failing offline cases reproduced an unchanged ticket sent as a replacement, a missed change beyond the visible window and a deletion inferred from an incomplete page. The Go service in domain/assets/service/ticket_sync.go compares every known revision before adding new IDs through the loaded tail. The Angular local and offline implementations imported in 150a33d29 had diverged. The broader membership checks cover both projection and attendance writes. Template and Base have no corresponding product ticket implementation.

Chrome 159 headless medians in ms for 393 / 1320 px, 120 samples per variant and viewport. The first three tests use warm in-memory tables and omit transport, persistence and rendering.

| Operation | Baseline | Before | After |
| --- | --- | ---: | ---: |
| Visibility of 300 tickets across 300 events | a4107a2b7 | 21.3 / 21.3 | <0.1 / <0.1 |
| 100 lookups by ticket code | a4107a2b7 | 0.8 / 0.7 | <0.1 / <0.1 |
| Repeat publication with 300 unchanged holders | a4107a2b7 | 7.8 / 7.9 | <0.1 / <0.1 |
| 10 offline comparisons of 282 known and 18 new tickets | 7d71728f6 | 1.9 / 2.0 | 0.8 / 0.8 |
| 300 ticket date and group labels | 7d71728f6 | 20.1 / 20.4 | 0.6 / 0.6 |

The ticket run passed 111 checks across 11 suites. Nine files reached 460/460 lines and 428/428 branches, including the three ticket services, repository, builder, two converters, code popup and scoped management policy. The mixed asset mapper remains partial. The broader membership run passed 170 checks across 13 suites with some overlap. Local Angular estimate 38,592/64,792 lines and 39,914/73,064 branches.

Production built with existing warnings. Across 19 steps, cold JS transfer fell by 9,979 bytes from a4107a2b7 to 1,480,829 bytes. Entry fell by 203 bytes and Home by 9,814. Chrome made 28 requests with zero warm transfer.

### MSC-146 local Angular asset availability on 2026-12-29

Frontend f42294446 fixes three reproduced problems. Empty cursors no longer force the first page. Date-only bookings end at local midnight, including across clock changes. Importing an asset summary preserves the source link. The local asset mapper and repositories are product-specific. Frontend history includes 150a33d29 and the template history has no matching local asset mapper or request repository.

The mapper counts intervals once per request set and uses the existing owner and event indexes. Matching undated slots retain their fallback counts. Calendar pages materialize only the requested dates. The tests include adjacent bookings, off-page overlaps, mixed ownership, deleted and pending requests, manager actions, and separate card counters.

| Isolated headless Chrome 159 median, 120 samples per width | 7573825ec at 393 / 1320 px (ms) | f42294446 at 393 / 1320 px (ms) |
| --- | ---: | ---: |
| Project 20 rows from 300 bookings | 6.3 / 6.4 | 0.4 / 0.3 |
| Project 20 daily totals from 300 bookings | 1.9 / 1.9 | 0.2 / 0.2 |
| Read 20 dates from a 3,653-day range | 0.8 / 0.8 | <0.1 / <0.1 |

The measurements cover data preparation. The 65 checks in six focused suites passed. Four files reached 364/364 lines and 536/536 branches together (record collection, asset entity, mapper and request repository). The larger assets repository remains partial. Local Angular estimate 38,820/64,774 lines and 40,266/73,006 branches.

### MSC-146 asset ownership and booking updates on 2026-12-29

Frontend ce501eaa2 and 78d99885e update the owner and request indexes in the same local write. A manager promotion used to clear the red badge while leaving the booking pending. An incoming owner saw zero bookings after taking over an asset with two. The scoped join accepted an ID already used by another event, and a transfer saved duplicate policy identifiers differing only in whitespace. All four failures were reproduced before the fixes. The existing Go implementations in domain/assets/service/asset_requests.go, asset_document.go and asset_member_action.go supplied the projection, ID and policy rules. The Angular flow originates in 150a33d29 and has no corresponding local asset repository in Template history.

| Headless Chrome 159, median of 120 isolated samples, 393 / 1320 px | Earlier frontend | Before (ms) | After (ms) |
| --- | --- | ---: | ---: |
| Refresh indexes for 300 assets with one booking each | f42294446 | 23.9 / 24.2 | 0.5 / 0.5 |
| Refresh one asset with 300 bookings | f42294446 | 0.3 / 0.3 | 0.2 / 0.2 |
| First duplicate join on 300 bookings | ce501eaa2 | <0.1 / <0.1 | <0.1 / <0.1 |
| 100 duplicate joins on the same snapshot | ce501eaa2 | 0.3 / 0.3 | <0.1 / <0.1 |

The first two measurements isolate the asset and booking table writes. The last two include the scoped lookup and response with a local user adapter. First-lookup p95 on desktop rose from 0.1 to 0.2 ms and stayed at 0.1 ms at 393 px. Repeated-lookup p95 went from 0.5 / 0.7 to 0.1 / 0.1 ms.

All 87 tests across six focused suites passed. The five measured files covered 1,071/1,071 lines and 1,186/1,186 branches. Local Angular estimate 39,039/64,769 lines and 40,479/72,824 branches. The production build passed with existing stylesheet budget and CommonJS warnings. Across 19 Chrome steps, cold JS transfer fell from 1,480,829 to 1,479,666 bytes with 28 requests and zero warm transfer. Entry increased by 102 bytes, Home decreased by 1,222 bytes.

### MSC-146 frontend CodeQL review on 2026-12-29

Frontend 09a782151 addresses the three open GitHub CodeQL results on master 312cf3c14. No analysis was returned for MSC-146. A subsequent GitHub scan is needed to verify closure. No alerts were dismissed.

- #56 and #57 covered both clipboard types in the idea and help editors. Both now format a DOMPurify HTML fragment after merging the selection. Inline styles, active content and comments are removed. Layout metadata is read before formatting saved help sections. Local blob and indexeddb image sources stay scoped to img src. The Base string helper does not return a DOM fragment or support these local image schemes.
- #58 pointed to graph object IDs in the standalone Three.js r165 asset. Keep the small Web Crypto patch when replacing that file until upstream provides equivalent behavior. Headless Chrome produced 10,003 distinct v4 UUIDs per origin including graph objects, exercising randomUUID on HTTPS and getRandomValues on HTTP.
- The editors and graph entered the product frontend in 150a33d29. Template frontend sources and history have no matching editors or Three.js asset. No Base, Template or backend change.
- Six files type-checked and 11 tests passed. The formatter covered 25/25 lines and 26/26 branches. Combined local Angular estimate reached 39,160/64,720 lines and 40,592/72,773 branches.
- Production build passed with existing warnings. Across the same 19 Chrome steps from 78d99885e cold transfer rose from 1,479,666 to 1,480,055 bytes. Requests rose from 28 to 29, warm transfer stayed at zero. Entry changed by +277 bytes and Home by -544. The idea editor added 664 transferred bytes including one shared formatter chunk (1,182 decoded bytes). Each editor can load separately without importing the other editor.

### MSC-146 payment history and asset receipts on 2026-12-29

Frontend 2a1993ae5 and e50615009 cover both paths to a recorded rental. The two paths came from 150a33d29. Template frontend sources and history contain neither popup nor the asset pricing builder. No shared package or server was changed.

- Seven regression cases failed at 09a782151. A delayed result could reopen a receipt after closure, destruction, viewer change or newer selection. Confirmation callbacks could apply another viewer's totals. Card data, registration results and service chat now check the active popup and viewer. Missing status no longer prevents a receipt from opening.
- Booking lookup uses the first match for the current viewer on legacy payments without a session. A supplied session ID must match. A replacement request array invalidates the index. The test read zero user IDs on a repeated lookup after indexing 300 requests.
- Both receipt views use the original audit, including zero totals, line discounts and partial legacy records. The event path skips demand pricing on an audited transaction. The pricing builder and payment methods popup cover 844/844 lines and 1,186/1,186 branches. The resource popup covers 1,229/1,229 lines and 1,464/1,604 branches. Six files passed type checking and all 237 focused tests passed.
- The local combined Angular estimate reached 39,267/64,771 lines and 40,777/72,791 branches. No new Sonar measurement.

Headless Chrome JavaScript medians with 300 requests, 120 samples per viewport at 393 and 1320 pixels, agreed on both widths. Comparing the previous session lookup at 09a782151 to 2a1993ae5, the first lookup stayed below 0.1 ms and 100 repeated lookups fell from 0.5 to below 0.1 ms. From 2a1993ae5 to e50615009 one audited checkout preparation fell from 0.1 to below 0.1 ms and ten fell from 1.0 to below 0.1 ms. These isolated checks exclude network and rendering.

Production build passed with existing warnings. Across 19 Chrome steps from 09a782151 to e50615009, cold transfer increased by 781 bytes to 1,480,836, including Home +578, payment +316, resource -83 and entry -33. Requests stayed at 29 and warm transfer stayed at zero.

### MSC-146 resource list updates on 2026-12-29

- Frontend b9de85b5a projects cards in SmartList pages of 18. With 300 assignments, a pending count change left 17 other row objects intact and the displayed card in place. The header showed 302 members and 2 pending, and the filter also showed 2. Assignment settings reads fell from 600 to zero. A changed assignment list, removal, restoration or mixed batch still requires a new aggregate. The store still copies its keyed membership snapshot on write.
- Frontend 77fdcc565 applies the blocked, contact request and refund counts returned by membership actions. The original implementation dropped all three values in the regression test. A stale response cannot overwrite a local change. The group account and profile tests exercise selective clearing. The template has no equivalent event resource popup or activity store.
- The six focused suites passed 178 tests. The four counter suites then passed 42 tests. The resource list and activity store covered 390/390 lines and 331/331 branches. The popup covered 1,252/1,252 lines and 1,483/1,624 branches. The combined local estimate reached 39,346/64,806 lines and 40,849/72,801 branches.

Isolated headless Chrome JavaScript on 300 assignments at e50615009 and b9de85b5a, with 120 samples per viewport, excluded rendering and network. At 393 px the median fell from 0.3 to below 0.1 ms and p95 from 0.6 to 0.1 ms. At 1320 px the median fell from 0.2 to below 0.1 ms and p95 from 0.3 to 0.1 ms. Production builds passed with existing warnings. Across 19 Chrome steps the list change added 1,510 compressed bytes and the counter change saved 462. Final cold transfer was 1,481,884 bytes in 29 requests with zero warm transfer.

### MSC-146 asset maps and payment receipts on 2026-12-29

- Frontend e9f5d612a uses the city when normalized accommodation routes contain only a blank address. The regression test checks the actual map URL. All 134 resource popup tests passed, with 1,252/1,252 lines and 1,548/1,624 branches.
- Frontend e0ea54e58 uses the same receipt validation in the form, submit handler and local repository. Nine regression cases failed before the fix, including six invalid submissions to the service and three stale actions. Tests cover identical request IDs on retry, picker failure and delayed selection. HTTP payments use the same Base request lifecycle as assets. Empty completion rejects and the first emission releases the subscription.
- All 145 tests in five focused suites passed. Manual receipt UI, validation and HTTP payments covered 120/120 lines and 149/149 branches. No matching template receipt, payment service or event resource map was found. The local Angular estimate reached 39,353/64,807 lines and 40,950/72,819 branches.
- Production build passed with existing warnings. Across 19 Chrome steps the cold transfer rose 657 bytes from 77fdcc565 to 1,482,541 compressed bytes in 29 requests. Warm transfer remained zero.

### MSC-146 local payment history and event cancellations on 2026-12-29

- Frontend 664239571 indexes payments, refund requests, sources and participants per immutable users table. Filtering reuses the active account's totals. Only the requested page resolves card artwork and refund previews. A 300-payment test counted 20 refund previews per page and confirmed refresh after a write. Calendar tests cross a leap-year month boundary. Refund notifications use the payment in question even when multiple charges share a checkout session.
- Frontend ce64ea95e gives the event service only newly created requests, removing two history projections. For a participant requesting 300 refunds the local database received one atomic write instead of 300. A repeat produced no new notifications and the pending count stayed at 300. Organizer refunds retain individual financial updates.
- All 50 targeted tests passed across four suites. The local payment service, summary mapper and partner repository covered 413/413 lines and 443/443 branches. Eight files passed targeted type checking. The Angular estimate reached 39,504/64,913 lines and 41,030/72,834 branches. The events service is still represented by its prior coverage in that estimate. No equivalent payment ledger was present in the template.

Headless Chrome JavaScript on 300 payments compared e0ea54e58 to the new code with 120 samples per width, excluding network, storage and rendering. At 393 and 1320 px first-page medians remained 0.2 ms. First-page p95 changed from 0.4 to 0.5 ms at 393 px and stayed 0.6 ms at 1320 px. Paging fell from 0.2 ms to below 0.1 ms at both widths. Repeated member filtering fell from 0.2 and 0.1 ms respectively to below 0.1 ms. The 300-refund median fell from 0.4 to 0.2 ms on both. Production build passed with existing warnings. Across 19 Chrome steps transfer fell 324 bytes to 1,482,217 compressed bytes in 29 requests with zero warm transfer.

### MSC-146 payment selection and refund deadlines on 2026-12-29

- Frontend 03e0e223e keeps pending card and counterparty choices scoped to the current popup. Five failing cases covered callbacks received after the control became disabled, read-only or destroyed. All 106 checks passed. The popup store, payment input and payment methods popup covered 614/614 lines and 759/759 branches.
- Frontend fae96364c shares one refund calculation between checkout, refund policy and the local payment repository. The frontend implementations from 150a33d29 disagreed on unzoned times and month overflow. The Go payment service uses UTC for unzoned input, clamps calendar months and includes the deadline. The checkout test formerly relied on the machine time zone. The tests now exercise UTC, leap day, the cutoff and one millisecond later. Server previews still take precedence. No equivalent payment UI or computation was found in the template.
- All 114 checks in seven focused suites passed. Policy UI, pricing contract and partner repository covered 305/305 lines and 407/407 branches. The prior wider PricingBuilder run is retained because only method visibility changed there. The local Angular estimate reached 39,620/64,867 lines and 41,160/72,779 branches.
- In two headless Chrome comparisons against 03e0e223e, a 300-payment history with two refund rules had first-read medians of 0.2 ms at 393 px and 0.2–0.3 ms at 1320 px. Desktop p95 rose from 0.7–0.8 to 0.9 ms. Paging and filtering medians stayed below 0.1 ms. The production build passed with existing warnings. Across 19 steps, cold transfer fell 616 bytes to 1,481,601 compressed bytes in 29 requests with zero warm transfer.

### MSC-146 checkout rows and persisted drafts on 2026-12-29

- Frontend c6715b948 indexes the active items, statuses and first slot metadata when the basket changes. Read-only history retains settled items. An editable basket containing a settled slot and a deleted add-on had repriced to EUR 55 instead of EUR 25. Delayed saves and old removal confirmations could replace later selections. A failed removal now leaves the original selection intact for retry. The initial five failure cases and the mixed-state price regression pass. All 74 targeted tests passed.
- Frontend 8f8e74755 uses the checkout snapshot already shared by activity records. Both date from 150a33d29. Drafts had missed the rejected item handling in a4107a2b7 and defaulted unpriced lines to USD even on EUR bookings. Drafts now use the basket currency. Normalized identifiers are deduplicated and invalid storage entries isolated. Event Explore reuses the order supplied by the draft store. The template has no equivalent event checkout or draft store.
- Five draft regressions reproduced before the change. All 133 checks passed across five suites. A separate eight-test run with Angular injection covered all 64 lines and 57 branches of the draft store. The Angular estimate reached 39,670/64,848 lines and 41,230/72,690 branches. Event Explore retains its previous coverage estimate.
- Chrome medians at 393 and 1320 px, 120 samples each. Against fae96364c, 20 repeated status and ID checks on a 300-item basket fell from 1.2 and 1.3 ms to below 0.1 ms. Grouping went from 0.1 ms to 0.1 and below 0.1 ms. Against c6715b948, expiring 20 of 300 drafts took 0.1 ms instead of 2.5 ms, with 1 storage write instead of 20. Measurements include serialization and use a storage stub, excluding device I/O, rendering and network. Production build passed with existing warnings. Across 19 steps, cold transfer rose 1,115 bytes to 1,482,716 compressed bytes in 29 requests with zero warm transfer.

### MSC-146 booking actions and slot selection on 2026-12-29

- Frontend 0c3cc0345 ties confirmation, cancellation and authorization callbacks to the active dialog. Twelve delayed action tests and a repeated-comparison test failed before the change. Booking status and price comparisons now reuse one decision and a cached basket signature. Counter and membership tests still pass. The 300-row comparison against 8f8e74755 measured a median under 0.1 ms for both new and changed confirmations at both widths, down from 0.5/0.3 ms and 0.5/0.5 ms respectively.
- Frontend 30414a4da parses start times once and indexes slots by local day. A 300-day catalog including all labels took 0.6 ms at both widths, down from 10.8 and 10.7 ms. For 300 slots spaced half an hour apart the median fell from 0.9 to 0.1 ms. Day pagination fell from 0.2 ms to below 0.1 ms. Shared date validation rejects invalid saved dates.
- Frontend 95038974e records changes by slot and optional ID. Tests reproduced a late response restoring a removal, a reserved add-on staying unavailable after slot removal, obsolete menu actions and unrelated selection reads. Saving and localization now update shared selection controls. An initialization effect that briefly cleared retry state during development is covered by three passing retry checks. The picker shares the checkout date formatter. No equivalent checkout or picker exists in the template.
- In headless Chrome at 393/1320 px, 120 samples each, editing and undoing one add-on among 300 selected slots and 300 options took below 0.1 ms versus 0.1/0.2 ms. Resolving extras for all rows fell from 0.5 ms to below 0.1 ms. Twenty header reads fell from 0.9 ms to below 0.1 ms. Timings cover JavaScript only. The production build passed with existing warnings. Across 19 steps, cold transfer fell 2,177 bytes to 1,480,539 compressed bytes in 29 requests with zero warm transfer.
- All 116 focused checks passed. The local Angular estimate reached 39,665/64,776 lines and 41,316/72,689 branches. The picker store still uses the previous coverage estimate.

### MSC-146 checkout totals and basket pages on 2026-12-29

Frontend da7faa0ad and c7b5fedd8 retain the two summary key separators from 150a33d29. The picker and review now share line rounding, currency and expiry selection through PricingBuilder. There is no matching checkout flow in the template.

- The picker rejected neither February 30 nor an outdated menu quote. Tests reproduced a price of 12 after a server update to 27. The picker now uses the current SmartList key for prices and extras, ignores a removed row and validates the selected calendar day in UTC.
- The Go and local endpoints return a cursor and SmartList appends each response. Two regression tests caught the picker returning all 300 reservations on each 15-row page and mixing pending picks into the wrong page. The picker now interleaves unsaved picks chronologically with the current page. Equivalent option catalogs and capacity-only updates leave the cards alone.
- In isolated headless Chrome at 393 and 1320 px, 120 samples per case, preparing the first and second pages of 300 stored reservations went from 0.1 ms median to below 0.1 ms. Each returned 15 rows instead of 300. This excludes network and rendering. At 300 priced rows the picker stayed at 0.1 ms and review stayed at 0.1 ms on desktop and went below 0.1 ms at 393 px.
- All 386 checks passed in six suites. The picker, store and PricingBuilder covered 899/899 lines and 1,124/1,124 branches. The rolling Angular estimate is 39,706/64,789 lines and 41,433/72,677 branches. The isolated production build and 19-step Chrome check passed. Cold gzip changed from 1,480,539 to 1,481,849 bytes, with 29 requests and zero warm transfer.

### MSC-146 event pricing and community appointments on 2026-12-29

Frontend a63cc8797 and 25c1ef82f share pricing between the local service and checkout. Both copies originated in 150a33d29. Go quoteSlot in event_checkout_pricing.go and PreviewSlotPricing use the selected occurrence's occupancy. The review previously used the parent even with a slot, producing 25 instead of 34 in the regression. The preview keeps cent rounding and checkout applies the configured rounding after discounts. The template has no case appointment or checkout equivalent.

- Local pricing normalized 300 templates once per row. It now prepares one catalog and indexes the selected templates in each rule. Calendar requests skip basket projection. Unused checkout tracking callbacks were removed after checking the template and all references.
- The appointment path retains the personal block checks from a05acf1eb. CaseConversation.Participation in Go and the existing local membership helper agree on accepted members. A test exposed an invited provider reading appointment data locally. Access now checks membership and service group. Blank operation IDs are rejected as in Go.
- Asset and appointment availability share the same strict time boundary search. Appointment windows use cumulative latest finishes. Selected bookings reuse same-day occurrences and appointment IDs, and adjacent slots can meet at a boundary. Cancellation uses a position index and still checks the case and actor before writing. It copies the appointment array for immutable storage. The existing provider calendar read still clones the stored snapshot.
- All 515 tests passed in 15 focused suites. PricingBuilder, record collection, asset mapper and both appointment files covered 845/845 lines and 1,256/1,256 branches. The rolling estimate is 39,902/64,801 lines and 41,612/72,538 branches.
- In headless Chrome 159, 24 warmed samples per width, median for 300 local slot quotes with 300 templates fell from 22.0 to 0.3 ms at 393 px and 21.7 to 0.4 ms at 1320 px. With a single shared template both fell from 0.9 to 0.3 ms. With pricing held fixed, projecting 300 occurrences against 300 reservations fell from 14.3 / 13.9 to 0.4 / 0.4 ms in the final run. This excludes storage, transport and rendering.
- The production build and 19-step Chrome check passed. Cold gzip changed from 1,481,849 to 1,481,741 bytes, with 29 requests and zero warm transfer.

### MSC-146 checkout review on 2026-12-29

Frontend f2a56ea66 follows the picker selection rules from 95038974e and preserves the immutable historical basket from the payment summary. The template has no equivalent event checkout.

- Restore the slot before validating saved extras. Review and picker resolve selected options by ID in catalog order. Repricing keeps separate definitions for two templates with the same optional ID. The review reuses the loaded basket, event pricing and per-template indexes.
- Missing or invalid start times prevent an implicit charge. Back and Escape release unpaid sessions while keeping settled and deleted rows intact. Delayed editor, promo and draft callbacks cannot change a different review. A repeated cancellation now sends one request and failures allow a retry.
- All 438 checks passed across six focused suites. The review, picker, picker store and pricing builder covered 2,348/2,348 lines and 2,846/2,846 branches. The rolling Angular estimate is 39,995/64,832 lines and 41,790/72,509 branches.
- In isolated headless Chrome 159, 120 samples per width, ten selections of two out of 300 extras with 300 templates fell from 0.3 ms at 393 px and 0.2 ms at 1320 px to below 0.1 ms median at both widths. The first selection changed from below 0.1 to 0.1 ms at 393 px and stayed at 0.1 ms at 1320 px. First selection p95 remained 0.2 ms at both widths.
- The production build and 19-step Chrome check passed. Compared with 25c1ef82f, cold gzip changed from 1,481,741 to 1,481,455 bytes, with 29 requests and zero warm transfer.

### MSC-146 resource assignments, booking order and checkout on 2026-12-29

Frontend a24b253e6, 489c0d464 and f56c74084 retain the stage lookup precedence established in 150a33d29 and 2d5f1e766 and the owner-specific updates from b9de85b5a. The template has no equivalent resource assignment or checkout flow.

- The viewer uses the indexed source card directly. Saving builds a single snapshot per assignment and rejects edits to a removed assignment. Capacity aggregation reuses the resolved settings. Booking display order and share counts reuse scoped request data without reordering direct lookups.
- Both booking and takeover preserve an accepted operation and its counter updates when reporting basket state fails. The shared store reports this error to Angular without sending a contradictory failure or retrying the payment. Obsolete editor actions cannot change a newer takeover. Blank booking currency now falls back to the asset currency before USD, consistently in the review and basket.
- All 306 tests passed in the three focused suites. The 158 resource popup tests passed again with a legacy unnormalized receipt. The popup, explorer and store cover 2,527/2,527 lines and 2,622/2,622 branches. Rolling Angular estimate 39,994/64,831 lines and 41,816/72,459 branches.
- In isolated headless Chrome 159, 120 samples each at 393 and 1320 px, ten viewer reads with 300 cards dropped from 0.6 to 0.2 ms and 0.5 to 0.4 ms median. Preparing fallback state remained 0.7 ms at both widths. With 300 bookings, initial ordering dropped from 0.7 to 0.1 ms at both widths. Ten repeat reads dropped from 6.4 and 6.5 ms to below 0.1 ms. Ten share counts fell from 0.1 ms to below 0.1 ms.
- The production build and 19-step Chrome check passed. Compared with f2a56ea66, cold gzip changed from 1,481,455 to 1,481,467 bytes with 29 requests and zero warm transfer.

### MSC-146 payment profile changes and simulator lifetime on 2026-12-29

Frontend a53064c0b, c85906728, 006ac5809 and a25db45e4. The template has no corresponding payment flow.

- The original currency picker and revenue summaries were added in 117a43e31 (MSC-97, release v1.0.2). Group profiles followed in e2b06dd5e. The isolation and paging tests from 96d09ba06 (MSC-102) protect profile-specific payment history, a retained list window and precise resume offsets. The live display update arrived in 3a2f81245. The original controller in backend 0ed9c1705 uses the current identity. The Go request selects the workspace profile in accounts/service/community_group_profiles.go before SelectCurrency. The local adapter stores the preference per profile.
- The regression tests change the active profile ID during a save and before a stale callback. The payment history store already closes on profile change. These tests do not establish that the normal menu remains visible or that one login can modify another account. The picker now checks the opening profile and ignores late display updates. Polling returns the latest page totals and trims a shrinking window. Currency conversion makes one pass.
- In the MSC-74 flow (92cd7e65d), hosted retries share a named window. A late confirmation keeps its recorded result without closing the new attempt's window. Concurrent loads of a single card design now issue one read and create one object URL. Failed reads can be retried.
- The simulator retains the profile boundary added in 96ea22af1 and the distinct configuration and authorization endpoints. The configuration frame in the simulator's internal/simulator/web/config.js posts directly to its parent. The admin popup checks the sending frame and origin and drops queued requests for closed surfaces.
- 42 provider checks, 139 currency and consumer checks and 26 simulator checks passed. The ten measured files cover 471/471 lines and 404/404 branches. The rolling Angular estimate is 40,154/64,833 lines and 41,961/72,477 branches.
- Production build and 19-step headless Chrome 159 run passed. Cold gzip changed from 1,481,467 to 1,482,326 bytes with 29 requests and zero warm transfer. Entry and home added 61 and 26 decoded bytes, with no new requests.

### MSC-146 local payment fixtures and admin editors on 2026-12-29

Frontend 9afb2bcb4, ed9490bee, 90ba5e688, 3dedf7457, aa1884fba and c7ab2c7b3. No matching product editors or payment fixtures were found in Template.

- 96ea22af1 and the local payment tests preserve personal ownership and manual card deletions. The fixture builder now indexes users and reuses owner and event references. Its 15 checks covered all 187 lines and 137 branches. With 300 users, events and assets, Chrome medians at 393 px went from 0.1 ms to under 0.1 ms on first and repeated calls. At 1320 px first and repeated calls stayed at 0.1 ms and under 0.1 ms respectively.
- f8d4094a0 selected the active revision on opening and newest on save. 394dec7b9 and dd844279a established the contextual menu and exclusion of system guides. The two menu projections normalized 73,200 keys for 300 revisions before indexing and 300 afterwards. A single 81-entry submenu on a fresh snapshot took 145.3 / 147.7 ms median before and under 0.1 ms afterwards at 393 / 1320 px. Preparing 300 revision rows took 11.6 / 11.4 ms before and 0.4 / 0.4 ms after. Title edits took 11.5 / 11.5 ms before and under 0.1 ms after. These Chrome 159 probes measured data preparation only, 20 samples per case.
- Retained the distinct clipboard priorities from c28ad3858 and 9fe5d6b4a. Both editors use WorkspaceHelpContent and the shared admin formatter. Base a348f45 already supports the panel aliases and the eight-image limit. Rating guides from 66dd0ef91 reuse field groups and identical selection menus.
- Eight of 20 regression checks failed against ed9490bee. Late loads, edits and confirmations could affect a reopened editor or another language. The editor now checks the session and selected document. Concurrent document and explanation loads remain independent. All 64 checks passed across five focused suites. The help editor, help service, workspace content builder and shared formatter reached 648/648 lines and 635/635 branches. Article editor coverage is still partial.
- Production build passed with existing warnings. Across 19 Chrome steps cold transfer fell from 1,482,326 to 1,481,646 bytes over 29 requests with zero warm transfer. Local Angular estimate 40,746/64,838 lines and 42,513/72,479 branches.

### MSC-146 article editing and paging on 2026-12-29

Frontend 13e751122 and 1f2d70b00 passed 38 targeted checks. The Angular article service covered 126/126 lines and 177/177 branches. MSC-18, MSC-39 and MSC-43 introduced translation identity, paging and local publication updates. The template has no equivalent product editor.

- Failed translations retain unsaved edits. A response for another editor, user or language no longer replaces the current draft or page. The article editor now uses the shared error display.
- The service keys the loaded admin and published pages separately. Editing a draft no longer drops unrelated published articles from the landing feed. One page update and edit previously made 619 comparisons against 300 articles.
- Chrome 159 headless with 300 articles at 393 and 1320 px, 120 batches per measurement. At both widths the median for a one-row page update fell from 0.07 to below 0.01 ms and an edit from 0.10 to below 0.01 ms. Translation indexing fell from 0.020 to 0.015 ms. These timings isolate client processing and exclude API and layout time.

### MSC-146 verification of reported MSC-153 issues on 2026-12-29

| Item | Result on MSC-146 |
| --- | --- |
| 153.01 Park Court | Frontend e638689a3 removed the MSC-115 block override on SmartList and sized the inline panel to the existing home frame. In Chrome 159 at 375 × 668 with the two Park Court demo records, wheel and touch now reach scrollTop 260 instead of 0. The last card ends at y=639 instead of 899. A short desktop viewport reached 98 px. A synthetic two-row Voting overflow case reached 96 px. The actual voting filter and separate counters have focused tests. |
| 153.02 Create group | The editor gives the member-list switch a separate row and clears the fixed rail at the policy header. The three launchers held their positions throughout scroll in mobile fixtures at 320, 360, 375 and 393 px. Previously one moved 74 px in one step at 375 px. The full label fit in English, German, Spanish and Hungarian. MSC-98 visibility semantics and the shared drag handling are unchanged. Wording and placement remain under 153.10. |
| 153.08 Landing login | Frontend ae2e34a85 and root 325bbe416 already set the shared login label. The new ce3f298de tests switch between Dating, Work and Community and check both authentication modes, the accessible label and the click target. Chrome verified the English header at 320, 375 and 1320 px and the other three languages on Work at 375 px. All four labels and versions matched after an isolated import of demo_db, e2e_db and myscoutee_db. Template 392dd3cc also matched its two languages. No live deployment was queried or changed. |
| 153.11 Event colours | Frontend ce3f298de uses teal for Active Events, amber for Pending and light neutral for All. Watchlist retains the blue of its actions from MSC-75. All eight menu entries have distinct palettes and matching triggers. Existing regular participant and pending cards already use teal and amber. Special statuses, calendar styling, action confirmations and red counters retain their own meanings. |
| Shared dropdown counters | Components f65aae3 preserves the explicit alert and success styles. The ink palette fixture changed from blue text on translucent blue to #171a21 on white. The event menu uses the light All row. Base 74f31db, Template 533a26f and the frontend use Angular archive 81bb7f3e0097. React's pin is unchanged. |

Chrome checks used isolated Angular fixtures. Components passed 67 tests, Base 10, Template 12 and MyScoutee 172. Both Angular production builds passed. Across the same 19 Chrome steps the cold transfer changed from 1,481,646 to 1,481,590 bytes, with 29 requests and zero warm transfer. Entry increased by 164 bytes. These are aggregate module preload measurements, not timings of all 19 screens.

### MSC-146 community form and announcement coverage on 2026-12-29

Frontend 60b6811f1 passed 26 targeted tests. The announcement list covered 64/64 lines and 117/117 branches. The group editor covered 88/88 lines and 114/114 branches. Together they covered 82/82 functions and 247/249 statements. The group editor now writes directly to the two writable signals introduced by MSC-139, matching the other community editors. The two forms preserve the same change events and read-only behaviour. The repeated Chrome scroll fixture kept the same offsets at all five mobile settings and both overflow cases reached the last row.

### MSC-153.13 Community and Activities shortcuts on 2026-12-29

Frontend b1b11e247 revises the MSC-115 and MSC-150 product shortcuts. Feed is light yellow, Cases slate, My services deep purple, Ticket dark blue and Payments red. Followed retains its original cyan. Watchlist, the inner popups, card actions and confirmation colours are unchanged. Template has no equivalent pair of shortcut rows.

All 11 targeted tests passed. The side menu presenters covered 17/17 lines and 63/63 branches. In an isolated Angular menu in Chrome 159, the ten buttons went from eight to ten distinct backgrounds at 375, 500 and 1320 px. Three darker buttons share white labels and icons. Groups and Cases retained the red badges showing 8 and 3. A separate check with two pending refunds confirmed the white outline around the red Payments counter.

Individual panel toggles measured 0.5 ms median before and after at all three widths. An alternating check of the old and new palettes in the same fixture used 90 samples of four toggles at each width. Median time per toggle including change detection and a layout read was 0.675–0.725 ms before and 0.525–0.550 ms after. This check covers the local panel, excluding loading and animation.

### MSC-146 article editor on 2026-12-29

Frontend 8f33ff454 preserves the MSC-17 and MSC-29 rule that edited articles save as drafts. Component tests reproduced five calls under a different active profile after switching profiles in the editor. No server write was tested. The editor now ignores stale publication, feature, trash and restore confirmations. The previous draft stays hidden and cannot be saved from the new profile. The original profile can resume it while the editor and draft remain open. No equivalent Template editor was found.

All 52 focused tests passed with 512/512 lines, 393/393 branches, 124/124 functions and 560/560 statements. The local Angular estimate covers 41,353/64,724 lines and 43,107/72,508 branches. An Angular fixture showed the failure message without a forced refresh. In Chrome 159 at 393 and 1320 px, 1,000 publish toggles took 1.1 ms median before and 0.4 ms after. Featuring changed from 1.0 to 0.4 ms. This isolates controller logic with a stub service and includes scheduling the old refresh microtasks, excluding rendering and network time. Expanding image links in 50 text nodes changed from 0.4 to 0.3–0.4 ms.

The production build passed with existing warnings. Across the 19 Chrome module preloads since the community checks, including the shortcut changes, cold transfer fell from 1,481,590 to 1,480,291 bytes. Entry rose by 35 bytes and the editor step fell by 80 bytes. There were 29 requests and zero warm transfer.

### MSC-146 localized articles on 2026-12-29

Frontend bd1c53bec aligns local article queries with the Go content mapper and landing repository from MSC-133 (ade519b). Explicit keys win, with German and Spanish joining the earlier Hungarian fallback as in the four-language release. The admin group filter now uses the requested workspace once, including counts. No equivalent product article service exists in Template. Each local table snapshot reuses its sorted pages and content key index.

All 96 focused tests passed. Seven files covered 857/857 lines, 805/805 branches, 215/215 functions and 931/931 statements. The local Angular estimate covers 41,507/64,686 lines and 43,356/72,436 branches. In Chrome 159 with 300 rows at 393 and 1320 px, batched median time per admin page went from 0.12 to 0.0014 ms. A warm key lookup fell from 0.14–0.16 to below 0.001 ms. Cold initialization took about 0.14 ms.

The production build passed with existing warnings. Removing the HTTP dependency on the local mapper reduced entry transfer by 12,798 bytes. Home grew by 1,049 bytes and the ideas editor by 11,677 bytes. Across 19 Chrome module preloads cold transfer fell from 1,480,291 to 1,480,142 bytes with one extra lazy request (29 to 30). Warm requests remained zero.

### MSC-146 landing article cache on 2026-12-29

Frontend a351f85ed and Template 0ede92d preserve the default fast cached response from MSC-117 and MSC-139. Both workers now honour explicit Cache-Control no-cache on landing content through their existing network-first handler. Both MyScoutee XHR callers opt in. Template has no corresponding product HTTP caller. Builds already stamp a new cache version. The 1.6.1 image refresh policy remains unchanged.

Both new worker tests reproduced stale text before the change. All 67 worker tests and 28 targeted Angular tests passed. The two HTTP adapters covered 108/108 lines and 155/155 branches. In an isolated production worker in Chrome 159 the previous first request returned v1 with HTTP caching disabled although the server sent v2. After the change the first XHR read returned v2 in 93 ms including 80 ms simulated server latency. It returned v3 with HTTP caching disabled and retained v3 offline. A different group and a different language both returned 503 offline. Reconnection returned v4. Each online read made one request and waits for that response.

The production build passed with existing warnings. Across 19 Chrome module preloads cold transfer increased by 500 bytes to 1,480,642 bytes. Requests remained at 30 cold and zero warm.

### MSC-146 local article migration on 2026-12-29

Frontend 12e4ddb6c extends the local placeholder upgrade from MSC-142. The 1.6.1 server migration matches the original title, excerpt and HTML before updating published, featured translations. Local SHA-256 values come from the v1.6.0 Angular data (4edc98ea7) after substituting local covers, which differ from server media URLs. A missing digest implementation leaves existing text intact. There is no product article seed in Template.

Both targeted repository tests passed with 45/45 lines and 48/48 branches. The v1.6.0 Hungarian fixture reproduced stale text before the change. Chrome 159 loaded all three products in four languages in an isolated IndexedDB fixture. The original implementation left 48 stale translations and the fix updated all 48 with one write. Two sets of 11 runs measured median first migration at 4.2–4.8 ms before, 6.7–8.2 ms with serial verification and 4.8–7.0 ms with concurrent verification. The one-time migration now checks the text. Subsequent reads of an unchanged snapshot went from 2.0–2.2 ms to below the timer resolution, without regenerating the default articles. Only additions rebuild the ID list.

The production build passed with existing warnings. The local data chunk gained an estimated 2.19 kB of transfer. This chunk was outside the 19 measured module preloads, whose cold transfer fell 198 bytes to 1,480,444 bytes with 30 requests and no warm requests.

### MSC-146 landing content tests on 2026-12-29

Frontend 04df7019c covers the shared product landing state and local adapter. All 12 targeted tests passed with 80/80 lines and 54/54 branches. They check in-flight reuse, workspace and language keys, retry, policy isolation, late workspace responses and route failures. The local Angular estimate covers 41,565/64,712 lines and 43,421/72,463 branches.

### MSC-146 landing previews and navigation on 2026-12-29

Frontend 7d3906433 keeps the localized links from MSC-150 and SmartList article navigation from MSC-148. Valid preview cards now carry their parsed sort times through sorting. Invalid cards stay excluded and the existing featured limit remains eight. Template has no equivalent product article carousel.

All 47 focused tests passed with 439/439 lines, 361/361 branches, 113/113 functions and 488/488 statements in EntryLandingComponent. Coverage includes delayed slides, locale-specific deep links, focus restoration, popup scroll locks and mobile article paging. The local Angular estimate covers 41,683/64,713 lines and 43,585/72,459 branches.

In Chrome 159 at 393 and 1320 px, 120 batched samples at each width kept identical ordered featured IDs. Median preview preparation for 8 rows changed from 0.0073–0.0080 to 0.0027 ms. For a synthetic 300-row input it changed from 0.458 to 0.075–0.083 ms. This isolates sorting and filter preparation, excluding paint and network. The production build passed with existing warnings. Across 19 module preloads cold transfer fell 30 bytes to 1,480,414 bytes with 30 requests and zero warm requests. The production worker again returned the current text on the first read and preserved the exact offline fallback.

### MSC-146 entry loading and session changes on 2026-12-29

Frontend b9fdb8d46 removes the 100 ms hold for the progress indicator introduced in e8aab6ef1 and removed in c1ce8855c. SmartList owns indicator completion. Concurrent readers still share a load. An earlier language cannot replace the active translations. In Chrome 159 at 393 and 1320 px with immediate and 20 ms responses, the isolated page and featured list callbacks delivered the result 0.1–0.2 ms after the response, down from 100.4–100.5 ms. The two landing services covered 81/81 lines and 56/56 branches.

Frontend 70c1a28f1 and 382451e63 keep consent retryable when storage fails, preserve revocation, and reload optional choices after an unavailable or replaced revision. Template 613cd048 and the Base entry flow from 86aaba4 already save once and load choices for the active revision. The product keeps its 30 most recent audit records. First approval took one optional settings write instead of two and fell from 0.020 to 0.015 ms in a Chrome storage fixture. Rechecking an unchanged 20-section document 10,000 times took 0.2 ms, down from 4.1–4.4 ms.

Frontend bc6e64a18 and 69115e156 recheck the session after the MSC-131 editor import and before sending coordinates for Login. MSC-100 and MSC-128 superseded the automatic permission probe and region dialog with Setup. Neither path exists in Template. Isolated Chrome medians per 10,000 calls with resolved dependencies changed from 1.8–3.3 to 1.8–3.5 ms for the editor and from 2.5–2.8 to 2.6–2.8 ms for Login. The stale editor and coordinate request were both suppressed.

All 168 focused tests passed. The local Angular estimate covers 41,871/64,626 lines and 43,737/72,410 branches. Production built with existing warnings. Across 19 Chrome module preloads cold transfer fell from 1,480,414 to 1,478,801 bytes with 30 requests and zero warm transfer.

### MSC-146 entry and local event projections on 2026-12-29

Frontend 3d6ed8086 preserves MSC-83/84 profile hydration and the session ownership check used by Base since MSC-145. A late demo profile read cannot navigate or log out the replacement session. All 206 focused tests passed. The entry page and both landing services covered 837/837 lines and 554/554 branches. Chrome 159 measured 2.1 to 2.1–2.3 ms per 10,000 isolated demo completions. A single viewport read on initialization reduced 1,000 layout checks from 1.9 to 0.9–1.0 ms.

Frontend 7f2574818, b8db2dcbd and b580299dc reuse the event index from 5cdd714c5. On a warm index, personal and Explore lookups only read copies of the requested event. Watch changes retain the index and an unchanged watch performs no write. Structural writes still require index construction. One badge calculation normalizes 300 records once instead of 1,500 times. The MSC-25/26 bulk handoff now observes the same MSC-75 visibility rules as individual reads. The regression test previously included a draft and a private event.

At 393 and 1320 px in Chrome 159, median cold lookup across 300 events fell from 0.550–0.563 to 0.038 ms. Warm lookup p95 fell from 0.575–0.588 to 0.013 ms. An isolated watch toggle fell from 1.200–1.213 to 0.012 ms. Badge calculation fell from 2.6–2.7 to 0.7–0.8 ms and the eight-user projection from 2.2–2.5 to 0.6–0.8 ms. These timings isolate repository work, excluding database normalization, IndexedDB and rendering.

Frontend a39032b70 returns the personal trash copy introduced by MSC-36 ahead of the active organizer record. A missing stage index now matches the Go resolver in event_stage_action.go. Index zero remains valid. Per 1,000 calls the personal lookup fell from 0.4–0.5 to 0.1 ms and stage lookup remained within 0.1 ms. Template has no matching event repository. All 166 tests across ten event-related files passed. The Angular estimate covers 42,088/64,590 lines and 44,056/72,451 branches.

The production build passed with existing warnings. Across 19 Chrome module preloads, cold transfer increased from 1,478,801 to 1,480,913 bytes. Entry and Home changed by +24 and −5 decoded bytes respectively. Requests remained at 30 cold and zero warm.

### MSC-146 local tournament groups and results

Frontend 15ecaee57 and ad0ef4e8f align the local snapshot with the selected slot in MSC-72 (db0407ab1) and the ownership checks in Go (ade519b0). Slots can inherit stage definitions while keeping groups, results and pending counts separate. Tests caught a cross-event overwrite, stale deletion erasing generated scores, and manual groups surviving stage retirement. Two slots now contribute four pending items to both parent copies and retain the three from a different stage. The local pair index also distinguishes synthetic IDs containing colons and retains match identity after a reversal. No equivalent tournament repository exists in Template.

All 180 focused tests passed. The local estimate covers 42,431/64,559 lines and 44,429/72,386 branches. In Chrome 159 at 393 and 1320 px, editing one of 300 matches fell from 0.030–0.035 to 0.015–0.020 ms. Loading a stage from 300 stored stage and group records took 0.005 ms instead of 0.240 ms in both viewports. These medians measure repository calculations with prepared data, excluding rendering and persistence. The production build passed with existing warnings. Across 19 module preloads, transfer fell from 1,480,913 to 1,479,237 bytes with 30 cold requests and none warm.

### MSC-146 local storage and ratings

Frontend b9e9cdd97 and 4d6bc2591 use the active resource generation introduced in MSC-73 and reuse owner indexes while the activity tables remain unchanged. Frontend 86c4da4df handles missing groups during the MSC-100 migration. Frontend b970efa00 retains the MSC-115 rating domain on placeholders and rebuilds rating projections when the source ratings, pending outbox or activity members change. Template has no matching local repositories.

All 127 tests in the latest focused run passed. The local estimate covers 42,645/64,459 lines and 44,673/72,292 branches. Chrome 159 at 393 and 1320 px measured repository calculations without rendering or IndexedDB. With 300 ratings, the 95th percentile for an unrelated write fell from 0.950–0.975 to 0.025 ms and the median for a vote update fell from 0.975 to 0.400 ms. With 300 resources, the 95th percentile for one owner lookup fell from 0.135–0.140 to 0.005 ms. The production build passed with existing warnings. Across 19 module preloads, transfer fell from 1,479,237 to 1,478,873 bytes with 30 cold requests and none warm.

### MSC-146 rating pages, pending votes and demo generation

Frontend f0056c6a3 reads the indexed participants and reuses the MSC-131 pair projection for each individual vote. Stored visibility, blocks and DTO redaction still apply. Frontend 8f4a5561a shares the pair exclusions across both adapters and updates Home only after successful queueing. Frontend abbd540b6 prevents stale acknowledgements and retries from replacing a newer edit, including MSC-92 meeting replies where both timestamps match. Frontend 14b9ce31d reuses the two demo cohorts and preserves the 32/16 cluster split. Template has no matching rating flow.

The focused runs passed 60, 157 and 94 tests respectively. The local estimate covers 42,571/64,340 lines and 44,620/72,185 branches. Chrome 159 at 393 and 1320 px measured the data path without rendering or persistence. With 300 profiles, 300 memberships and 300 votes, a ten-card page fell from 1.475–1.500 to 0.050–0.075 ms median. Generating demo ratings for 50 users fell from 8.1–8.5 to 4.3 ms and for 300 users from 67.1–67.3 to 13.7–14.4 ms. Eight fixture sizes matched apart from generated identities. The production build passed with existing warnings. Across 19 module preloads, transfer fell from 1,478,873 to 1,478,154 bytes with 30 cold requests and none warm.

### MSC-146 offline rating pages and meeting evidence

Frontend 7e0b9e5f6 indexes cached tabs and shares the SmartList comparator across local and offline pages. The date-only end includes the whole UTC day. Offline continuation tokens now match the JSON expected by the Go page in 701df88. Frontend 9587431a7 looks up meetings by participant, preserves both views of the original scores, and excludes campaign votes as in the Go meeting projection (0e49d03). Template has no equivalent. The 63 and 71 focused tests passed. Local estimates cover 42,529/64,265 lines and 44,648/72,085 branches.

Chrome 159 at 393 and 1320 px returned the same ten cached cards from 300 rows. Offline page preparation fell from 0.181–0.184 to 0.053–0.056 ms median. Refreshing another tab took 0.006 ms with a prepared HTTP response. With 300 ratings, calculating the six meetings for a table of four fell from 0.112 to 0.069 ms median, excluding storage and rendering. Both production builds passed. Across 19 module preloads, transfer changed from 1,478,154 to 1,477,491 and then 1,478,443 bytes. Entry changed by −336 decoded bytes and Home by +617 across the two builds. Requests stayed at 30 cold and zero warm.

### MSC-146 individual rating edits and SmartList row layout

Frontend aa9d98732 uses SmartList row keys, scoped rating lookups and shared counts. The MSC-131 single reply to a received pair stays visible while pending and after acknowledgement (26b036896). Frontend 871c626fc uses the stretched SmartList grid cell, restores scroll snap on cancellation, and allows the same editor to reopen during close. It keeps the MSC-9 easing from 558a7beb0. Template has no corresponding rating editor or adapter.

The focused runs passed 196, 96 and 111 tests. The six rating service and ordering files covered 639 lines and 742 branches, and the five editor files covered 310 lines and 257 branches. Local application estimates cover 42,766/64,135 lines and 44,859/72,056 branches. Chrome 159 at 393 and 1320 px with 300 cards measured the local rating lookup at 0.206 ms before and below 0.001 ms after indexing. Preparing a ten-card page cost an extra 0.013–0.025 ms. Calculating the reveal position fell from 0.150–0.155 to 0.010–0.015 ms with the same target. The build passed with existing warnings. Across 19 modules transfer fell from 1,478,443 to 1,477,560 bytes, with 30 cold requests and none warm. Entry grew by 629 bytes and Activities shrank by 1,389 bytes.

### MSC-146 · Activities and membership updates

Frontend 781a7db36 scopes case confirmations and rating callbacks to the active profile. Frontend 9bbde5992 shares the local event index across capacity and membership reads. Frontend d08a93646 uses it for single-event lookups, reuses counts while the membership table is unchanged, and patches HTTP rosters by membership ID. The visible invitation can supply the title. Current event data still controls management, order and checkout state. The template has no equivalent Activities event repository or popup.

The focused run passed 320 tests in 18 suites. Local application estimates cover 43,327/64,124 lines and 45,467/72,088 branches. In isolated Chrome 159 with 300 rows at 393 and 1320 px, median repeated local event lookup dropped from 0.600/0.500 ms to 0.002/0.003 ms. The production build passed. Transfer across the same 19 modules fell from 1,477,560 to 1,476,923 bytes with 30 cold requests and none warm.

Frontend 684fc5786 checks blank row keys and member replies without group data or counter overrides. One focused Angular run passed 470 tests in 27 suites. Its V8 report covers all 130 executable lines and 142 branches on the changed lines of d08a93646 compared with 9bbde5992. Across the eight production files it covers 2,637/3,787 lines and 2,687/4,382 branches. The application estimate is 43,343/64,124 lines and 45,484/72,088 branches.

Headless Chrome 159 compared 9bbde5992 with 684fc5786 on a mounted SmartList with 300 cards and 300 member records. The test used the local services, popup methods and a small row template with navigation and badge listeners stubbed. Each cell gives the median in ms before → after across 40 samples per build. The second run reversed the initial build and viewport order.

| Operation | 393 px | 393 px reversed | 1320 px | 1320 px reversed |
| --- | ---: | ---: | ---: | ---: |
| Prepare invitation member navigation | 0.84 → 0.14 | 0.82 → 0.16 | 1.08 → 0.18 | 0.80 → 0.16 |
| Prepare paid event menu | 0.50 → 0.02 | 0.50 → 0.02 | 0.74 → 0.02 | 0.48 → 0.02 |
| Compute one sort key | 0.44 → 0.02 | 0.44 → 0.02 | 0.72 → 0.02 | 0.44 → <0.02 |
| Patch one card including change detection | 1.0 → 0.9 | 1.0 → 1.0 | 1.1 → 0.8 | 0.9 → 0.8 |
| Replace all 300 cards including change detection | 7.5 → 8.3 | 8.3 → 8.8 | 6.2 → 7.2 | 7.4 → 7.4 |

Full replacement was 0.5–0.8 ms slower at 393 px. That phase used the same conversion and fixed sort configuration in both builds. The benchmark does not establish a cause. Each partial update preserved focus, the source row and total count. Median frame spacing was 16.7 ms with no sampled interval over 25 ms during the partial updates. These are isolated browser measurements without network latency or device WebView testing.

A separate control ran only full replacement with the same 300 rows, removing the menu, invitation, sorting and sync operations between replacements. Across 120 samples per build at each width, 393 px median and p95 were 4.1/8.5 → 3.9/5.8 ms, then 4.0/7.7 → 3.9/7.7 ms with reversed page creation order. At 1320 px they were 5.6/11.4 → 5.6/10.6 ms. The slowdown in the mixed run did not reproduce in isolation.

### MSC-146 Angular HTTP review

Reviewed the twelve reported paths from frontend `684fc5786` through
`a86c7f6e2` against Go `a5080e3`. Deploy these client and server changes
together. Counts describe the calls made for the specified action on the
HTTP route. They exclude unrelated panels, static resources and retries.
One HTTP response may still involve several server reads.

| Action | Previous requests | Current behaviour and reason |
| --- | --- | --- |
| Resolve one event card | Two whole lists | One detail GET with the card view and viewer visibility rules. |
| Restore Event Explore baskets | Page plus one per event | One filtered page POST includes the viewer's saved drafts. Preserve local edits and show the page if basket loading fails. |
| Warm profiles | One per missing ID | An authenticated or demo session requests its own missing profile at most once. The identity endpoint cannot fetch arbitrary members. Offline and sessionless development lookups retain their own paths. |
| Summarise Case memberships | No UI caller | MSC-115 added a detail request per Case in `96ea22af1`. Only MSC-146 tests called the bulk method. Removed the unused Angular method and summary cache. Single-owner reads, roster changes and the public Go API remain. |
| Save asset requests | One per edit | One batch returns individual outcomes. Retry a single failed item with the single-save route. |
| Open a tournament stage | Two | One response contains groups and optional standings for the selected slot or event. A later membership change can refresh the standings independently. |
| Generate an asset partner invite | Two | One invite request uses the signed-in affiliate. No need to load integration settings. |
| Open the affinity graph | Three | One response shares a layout across metadata, first forest page and root tile. Zooming and paging still load on demand. |
| Open Help Editor | Document and explanations | One editor read includes scoped explanations. A language pack is an independent asset. |
| Prepare Admin Reports links | One or two | One token request returns the applicable links, preserving partial success and synchronous opening of the browser window on click. |
| Open Operator | Four across nested loads | One registry response includes the registered operator's claim. Opening Community later loads providers and announcements together. |
| Open Operator revenue | Two eager reads | Load revenue first. SmartList requests settlement history on display and owns paging. Failure of external history leaves local revenue available. |

The membership cleanup passed 14 tests across three focused suites. The HTTP
membership service covered 135/135 lines and 211/211 branches. The 13 changed
executable Go files covered 2,408/2,408 statements and 1,479/1,479 branches
in [focused checks](reference/msc-146-go.md#local-estimate-after-the-angular-http-changes).
Template has no equivalent product flows.

The production build passed. Across the same 19 Chrome 159 module preloads,
cold transfer grew from 1,476,923 to 1,477,585 bytes (+662 bytes, +0.045%).
Entry added 436 bytes and Home added 218. Both runs made 30 cold requests
and transferred zero bytes on warm preload. This measures JavaScript
delivery only. It does not measure API latency or device WebView behaviour.

### MSC-146 group menu and popup checks on 2026-12-30

Frontend ce9624a90 binds confirmation actions to the account that opened
the group list and suppresses late errors for another account. The member
popup passes the accepted viewer ID from its existing summary. The group
list can choose the same refresh operation without scanning the roster.
The group card builds its menu once for the badge and action state.
Template has no equivalent community group list.

All 98 focused tests passed. The two group stores, change store and card
converter covered 321/321 lines and 413/413 branches. Headless Chrome 159
compared the callback with f234d0f46 using a 300-member roster and an
accepted viewer in the final position. Over 60 batches of 10,000 calls
after 30 warmup batches, median time fell from 2.7 to 0.1 ms per batch
and p95 from 2.9 to 0.1 ms. The same refresh was selected throughout.
This measurement excludes rendering and HTTP.

### MSC-146 local group pages on 2026-12-30

Frontend 8ce2a7acc reuses indexed membership and the existing per-table counts.
It counts organizers on group cards while keeping them out of participant
capacity. Sync still returns changes to known cards beyond the visible
window. A missing account can no longer leave a partially saved policy.
Template has no equivalent group service.

All 117 focused tests passed. LocalCommunityGroupsService covered 276/276
lines and 537/537 branches. In Headless Chrome 159 the service and repository
methods from ce9624a90 and 8ce2a7acc returned identical JSON for 300 groups
with 25 members each, a ten-card first page and a sync with ten known
revisions. After 20 warmups and 60 alternating samples per version, the
page median and p95 went from 0.9 and 1.7 ms to 0.2 and 0.3 ms. Sync went
from 0.9 and 1.1 ms to 0.1 and 0.2 ms. The in-memory fixture excludes
rendering, storage I/O, network time and simulated route delay.

### MSC-146 local membership and Game checks on 2026-12-30

Frontend 8dd753d3e uses the existing owner buckets and invalidates the meeting
graph when membership, event or Mingle tables change, including equal-time
replacements. The storage layer retains unchanged users and Mingle tables
as it already did for events. The card store prepares only the requested mode
and calculates distance scores once before sorting. Template has no equivalent
membership or Game tables. All 205 focused tests passed. Workspace storage and
the local membership repository covered 674/674 lines and 823/823 branches.

Headless Chrome 159 compared 8ce2a7acc and 8dd753d3e in alternating order with
20 warmups and 60 samples per version. The fixture used 80 users, 300 events
and 25 members per event. Graph lookups were warm and each card generation
started with an empty card map. Results matched in content and order.
Times below are milliseconds for the whole batch. Values below the timer
resolution are shown as <0.1. Rendering and transport were excluded.

| Operation | Calls | Previous median | Current median | Previous p95 | Current p95 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Did users meet | 100 | 14.3 | <0.1 | 15.1 | <0.1 |
| Event involvement | 20 | 4.4 | 0.3 | 4.5 | 0.4 |
| Friends in common | 1 | 5.9 | <0.1 | 6.5 | 0.2 |
| Separated friends | 1 | 5.0 | 0.2 | 5.9 | 0.9 |
| Outside network | 1 | 5.8 | 0.9 | 8.4 | 1.6 |

### MSC-146 event HTTP checks on 2026-12-30

Frontend 8f76662a9 propagates a rejected takeover to the existing confirmation
dialog. The adapter inherited an optimistic placeholder from 150a33d29.
The Go controller now returns an error status on failure. Both the pending
card and counters stay in place until the request succeeds. Template has
no corresponding event endpoint or screen.

The HTTP service and Activities controls passed 135 focused tests.
HttpEventsService covered 378/378 lines and 1,023/1,023 branches.
Headless Chrome 159 compared 8dd753d3e and 8f76662a9 for 60 alternating
samples after 20 warmups with matching successful responses and one
mock HTTP call per operation. For 50 pages of 300 rows per sample, both
versions took 0.014 ms per page at the median and 0.018 ms at p95.
For 1,000 successful takeovers per sample, median batch time fell from
0.3 to 0.2 ms and p95 from 0.6 to 0.5 ms. These timings exclude the
network and rendering.

### MSC-146 experience import on 2026-12-30

Frontend fdf02f76e removes fragment deduplication added in 558a7beb0.
With a shared date range and 60 distinct jobs in a PDF, Chrome 159
returned one job before the fix and all 60 afterwards. Complete duplicate
entries are still skipped. Profile editing and onboarding use the preview
before saving. Template has no equivalent experience importer.

All 42 focused tests passed with 759/759 lines and 559/559 branches across
the parser, mapper, service, repository and two adapters. Headless Chrome
compared 8f76662a9 and fdf02f76e on documents with matching results for
60 alternating samples after 20 warmups. For 300 plain-text jobs, median
time fell from 3.2 to 3.0 ms and p95 stayed at 3.5 ms. For 60 indexed PDF
streams with distinct dates, median time fell from 0.87 to 0.72 ms and p95
from 1.17 to 1.05 ms per PDF, measured in batches of ten.

### MSC-146 experience manager on 2026-12-30

Profile editing and onboarding supply form values. The optional route
input stopped being set by onboarding in 15ea310a1. The registered
adapter contract remains covered separately. In frontend 2ee133ffe the
SmartList query follows the visible All filter after import. Only requested
rows are projected and a change to the input or selected type recomputes
the order. Template has no equivalent manager.

All 20 focused tests passed. The component covered 303/303 lines and
183/183 branches. Headless Chrome 159 compared fdf02f76e and 2ee133ffe
with 300 local entries, matching page results, 20 warmups and 60 alternating
samples. The first 50 rows took 0.4 to 0.1 ms at the median and 0.8 to
0.1 ms at p95. All six pages together took 2.6 to 0.1 ms at the median and
3.1 to 0.2 ms at p95. Measurements exclude rendering.

### MSC-146 profile forms on 2026-12-30

Frontend d389b9333 calculates completion from the existing FormFlow items.
It skips constructing unused menus and indexes detail paths once for the
form. Closing or replacing an onboarding draft invalidates its outstanding
save result. The editor no longer rebuilds its model twice for a privacy
change. The workspace version from 150a33d29 has custom experience and
detail controls. Template uses the Base editor (c51b90a) with a different
ProfileEditorStore and no corresponding detail, upload or onboarding flow.

All 47 focused tests passed. The two editors, form converter, experience
manager and WorkspaceProfileStore covered 907/907 lines and 750/750 branches.
The statement report counted 970/971, with one location at the Angular
forwardRef for the experience manager. The form value accessor is tested.

Headless Chrome 159 compared 2ee133ffe and d389b9333. Ten combinations
of draft data and compact or full layouts produced matching serialized
data and models apart from the generation timestamp. Timings use 60
alternating samples after 20 warmups and exclude rendering.

| Operation | Calls per sample | Median before (ms) | Median after (ms) | p95 before (ms) | p95 after (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| New profile draft | 10 | 0.28 | 0.05 | 0.39 | 0.08 |
| Form model with 300 experiences | 5 | 0.56 | 0.22 | 0.62 | 0.26 |
| Completion with 300 experiences | 10 | 0.56 | 0.01 | 0.60 | 0.02 |

### MSC-146 profile counters and snapshots

The Advanced badge introduced for scoped membership in dbc50676a reads
server menu totals from the profile until live counts arrive. The snapshot
copy omitted these totals. A profile with 12 Advanced items, 5 memberships
across products and 2 in scope showed 2 instead of 9. Preserve a detached
copy through edits and merge partial counter updates. The template uses
the Base profile store and has no corresponding product badge. Its shared
notification preference path still uses the existing store method.

The profile store, realtime converter and profile utilities passed 61 focused
tests with 380/380 lines and 436/436 branches. Headless Chrome 159 compared
d389b9333 with 76bb2c89f using a profile with four groups of six fields.
For updates without menu totals the serialized profiles matched. Measurements
are per call over 60 alternating samples of 100 calls after 20 warmups.

| Operation | Median before (ms) | Median after (ms) | p95 before (ms) | p95 after (ms) |
| --- | ---: | ---: | ---: | ---: |
| Apply a realtime snapshot and read the profile | 0.005 | 0.004 | 0.007 | 0.005 |
| Update notification preferences | 0.002 | 0.002 | 0.004 | 0.003 |

### MSC-146 profile loading

The local profile reader still built the entire game stack for a filter
count from the MSC-139 migration. Home reads the game service snapshot.
Remove the unused profile field and its projection. The real repository
test covers present, unknown and missing identities with no stack call.
The shared Base reader delegates to the product. Template has no game
stack or corresponding product-specific summary.

Chrome 159 compared 76bb2c89f with fef419a03 on 300 public profiles
(299 candidates). Median local profile read time was 0.466 ms before and
0.002 ms after, p95 0.490 and 0.004 ms, over 60 alternating samples of
50 reads after 20 warmups. The repository used in-memory records, with
storage and route delays excluded. Results matched apart from the removed
count.

The user summary now respects the same online demo rule as the full
profile on network errors. Offline and Firebase recovery still work.
A transient failure reads a cached profile once. All 122 focused tests
passed. The HTTP user adapter covered 150/150 lines and 214/214 branches.

### MSC-146 account and workspace updates

Base ProfileState (a348f45) stores the active profile in the same index
and already copies records on lookup. The product now uses that result
directly and shares its profile copy with the list reader. HTTP and local
adapters both build initial counter buckets. Pass them to ActivityStore
with field fallbacks for partial offline buckets. Tests cover live updates
during a profile request, refunds, pending contacts and blocked counts.
Keep the workspace selector usable after a failed location read and
ignore late profile saves from a previous login. The template uses the
shared Base flow and has no workspace counter merge to change.

The workspace service and profile utility covered 385/385 lines and
408/408 branches with 103 focused tests. Headless Chrome 159 compared
fef419a03 and d067d79eb using 300 in-memory profiles, with 20 warmups
and 60 alternating samples. Selected identities, names, images, languages,
ticket and chat counts matched.

| Operation | Calls per sample | Median before (ms) | Median after (ms) | p95 before (ms) | p95 after (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Read by ID | 500 | 0.0010 | 0.0006 | 0.0012 | 0.0008 |
| Read all cached profiles | 5 | 0.24 | 0.18 | 0.26 | 0.22 |

### MSC-146 local profile edits

The product mapper (150a33d29) omits payment methods and external invites
from public profiles. Saving that profile discarded both local fields.
An edit now preserves them, while an explicit empty payment list still
clears the methods. The regression test failed before the fix. Base
UsersRepository (a348f45) already merges with the previous record and
the template has neither product field. Local updates now reuse the
stored profile and counter buckets when constructing realtime snapshots.

The eight files covered 894/894 lines and 1056/1056 branches in 214
focused tests. Headless Chrome 159 compared d067d79eb and 40d6e1c45 after
20 warmups across 60 alternating samples. Profile inventory and group
counts matched. Times per call exclude storage, network and demo delays.

| Operation | Calls per sample | Median before (ms) | Median after (ms) | p95 before (ms) | p95 after (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Read one profile | 100 | 0.003 | 0.003 | 0.004 | 0.004 |
| Build realtime snapshot | 50 | 0.010 | 0.006 | 0.012 | 0.008 |

### MSC-146 local rosters and share links

Local roster construction converted the user directory for every member.
It now uses the Base repository's indexed record lookup and the same profile
mapper. Legacy asset requests without IDs still use the name and initials
lookup. Missing demo profiles retain their seeded fallback. The per-owner
counts introduced in d08a93646 already collect the unique participant and
pending IDs. Return copies of those IDs for summaries, preserving the
record-based capacity floor and the organizer-only rule. This removes
the old snapshot builder and avoids projecting profiles to read capacity.
These product rosters and report links have no equivalent in the template.

Headless Chrome 159 compared d57a905fe and 388c62698 with 300 local
users and 300 accepted members, the real membership repository and
in-memory profile data. Four warmups preceded 20 alternating samples.
Serialized results matched. Times per call exclude network, rendering,
storage and personal block checks.

| Operation | Calls per sample | Median before (ms) | Median after (ms) | p95 before (ms) | p95 after (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Project roster with profiles | 1 | 140.5 | 1.2 | 142.8 | 1.5 |
| Read summary on unchanged table | 100 | 0.045 | 0.001 | 0.048 | 0.002 |

The roster service, repository and activity mapper covered 957/957 lines
and 1187/1187 branches with 258 focused tests. Another 34 tests covered
105/105 lines and 115/115 branches across five share-token files, including
the single POST for both report links introduced in 10f204e22.

### MSC-146 moderation dashboard

The original reports popup (150a33d29) resolved every card by flattening
the dashboard reports and searching both lists. The admin workspace now
indexes the normalized lists by ID using computed signals. Queue entries
still take precedence over blocked entries. The blocked list updates an
existing card through SmartList by key. Unblocking removes it and reduces
the total. A missing date used to break newest-first ordering. A regression
test reproduced a newer block appearing below an older one. The template
has no moderation dashboard. The product reuses the shared counter helpers.

Headless Chrome 159 compared 388c62698 with b5aed2ea2 on 300 users and
900 reports. Preparing 12 detail card models on an unchanged dashboard
took 0.147 ms before and 0.006 ms after at the median (p95 0.157 and
0.008 ms). Each of 60 alternating samples included 100 batches after
20 warmups. Serialized cards matched. This excludes network and rendering.

The popup, workspace store and review control covered 551/551 lines
and 641/641 branches in 46 tests. V8 reported 582/584 statements with
the remaining two mapped to the popup class declaration at line 159.

### MSC-146 admin sessions and local moderation

The failure path from fdd678f82 checked the demo session. Three new
tests reproduced stale responses during login changes. The page now
checks the existing Base session identity before applying dashboard,
error and counter responses. An avatar refresh keeps the same identity.

In 150a33d29 the local moderation service saved the current visibility
even on a second block. The test recorded "blocked" in place of
"friends only". Repeating either action now leaves the profile unchanged,
as in Go ModerateProfile (ade519b0). IndexedDB resolution checks scope
and updates the selected review in the same Base read-write transaction.
Only a transition to resolved triggers a notification. The template has
no equivalent admin page or moderation store.

With 300 profiles, 900 reports and 300 feedback items, headless Chrome 159
compared b5aed2ea2 with 560a787c5. Local dashboard construction took
1.825 ms before and 1.150 ms after at the median (p95 2.000 and 1.500 ms).
The full serialized dashboards matched across 60 alternating samples of
four calls after 20 warmups. This measures data preparation only.

The admin page, menu and two data services covered 305/305 lines and
175/175 branches in 44 tests. Five local services and repositories covered
406/406 lines and 502/502 branches in 76 tests.

### MSC-146 admin review and support links

Two tests reproduced a warning form retaining its previous success state
and a warning without a report sending another user's report ID. Each
opening now starts with the selected report or an empty selection. Both
moderation popups use the workspace store's indexed user and report
lookups (8537922d5). The help and admin entry pages share the existing
two-frame selector close sequence (029d09b58).

The reports and feedback lists from 150a33d29 constructed full chat
rows solely for day grouping. ActivityUtils accepts the date directly.
In headless Chrome 159, preparing page one (20 of 300 entries) took
0.10 → 0.06 ms for feedback and 0.10 → 0.08 ms for reports at the median.
P95 was 0.12 → 0.08 and 0.12 → 0.10 ms respectively. The comparison used
029d09b58 and the list changes in 562e80777, with 20 warmups and 60
alternating samples of five calls. Display fields including day labels
matched outside the timed section, excluding the internal eagerDetail
payload. The template has no equivalent admin review lists.

Three focused runs covered 651/651 lines and 735/735 branches (46 tests),
306/306 and 256/256 (46 tests), then 647/647 and 698/698 (110 tests).
The runs overlap. V8 still maps two uncovered statements to the reports
popup class declaration.

### Admin job schedules and counters (MSC-146)

A focused regression first failed against 562e80777. A manual demo run
restored another job's old settings after a concurrent edit. The service
now records only that job using the existing IndexedDB transaction. The
group counter uses the committed result without rereading the store and
skips unchanged user writes. The local scheduler, editor and HTTP adapter
retain the interval and calendar behavior from 150a33d29 and a05acf1eb.
The template has no equivalent admin job editor.

Frontend ff937f91b passed 111 tests across six suites. The seven measured
files reached 1,021/1,021 lines and 1,248/1,248 branches. Grouping 300
configuration fields into six groups in headless Chrome 159 took
0.023 → 0.011 ms at the median and 0.044 → 0.012 ms at P95 against
562e80777. The test compared all ordered groups and fields after each
batch of 100 calls, using 20 warmups and 60 alternating samples.

### Admin activity projections (MSC-146)

Frontend 2d93f4f8d groups the two-week activity series by day, deduplicates
messages by ID and computes edge activity from the first and last UTC days.
It preserves the 60-member event limit, previous daily snapshots and the
inclusive 30-day window in the Go graph service. The Angular projection
originated in 150a33d29 with later repository changes in a05acf1eb.
The template has no equivalent. The five measured files covered 274/274
lines and 428/428 branches in 20 tests.

Headless Chrome 159 compared the entire dashboard against ff937f91b at
a fixed time with 300 users, 320 event records, 300 assets, 1,400 ratings,
3,200 message records and 300 memberships. The snapshots matched in
20 warmups and 60 alternating samples. Median time fell from 23.8 to
6.2 ms and P95 from 25.1 to 7.3 ms.

### Stats popup and timeline cursors (MSC-146)

Two tests failed before ffc224f32. Closing the stats popup before its
queued load still issued a request. Changing the active admin profile
during a load could show the old snapshot. Effect cleanup now invalidates
both pending loads and queued work. The three SVG timelines introduced in
150a33d29 share pointer handling in the existing chart module. Neither
lazy view imports the other. The template has no matching chart views.

The two targeted suites passed 14 tests covering all 236 lines and 200
branches across both views and the shared chart. Checks include rendered
timelines, pointer capture, keyboard navigation, currency switching and
the refresh overlay.

### Monitoring filters and retry (MSC-146)

Before 275240379, a rejected filter request left the previous cards under
the new label, and selecting that filter again did nothing. Closing before
the queued load still sent a request. Both failures reproduced in the
rendered popup. It now hides stale cards, keeps the filter counts and
permits a retry. The local adapter counts filter groups in one pass. Admin
metrics share the same number formatter across monitoring, statistics and
demo data. No template counterpart was found for these views from 150a33d29.

The service and builder run passed 38 tests, covering 191/191 lines and
400/400 branches. The popup passed five tests with 88/88 lines and 56/56
branches.

### Demo admin bootstrap (MSC-146)

Frontend 3509bca90 retains the graph and statistics write order from
150a33d29. Bootstrap passes the three returned snapshots to the statistics
repository, saving three IndexedDB reads. The test for rated clusters calls
the existing graph repository directly. Checks cover preservation of
custom admin photos, missing legacy groups, scoped counter updates and
incomplete profiles. The template has no demo admin graphs.

The focused run passed 51 tests with 238/238 lines and 333/333 branches
across five files. The rolling estimate now counts 617 files after removal
of the unused graph seed wrapper.

### Admin affinity graph (MSC-146)

Angular commit `a52af802c` preserves the initial bounded GET from
`a3d88365c`. The bundled frame only requests the initial graph, forests,
tiles, neighborhoods and images. Removed unused client methods for separate
metadata, the full snapshot and rebuilding the layout. The template has no
matching admin graph. The popup cancels requests on profile changes and
ignores late responses. Tests reproduced a live request after a profile
change and an extra failure message on a cancelled request before the fix.

The local graph computes each member's weighted degree once and groups
edges by connected component. Headless Chrome 159 compared with `3509bca90`
on 300 members and 1,400 links, 20 warmups and 60 alternating samples.
Forest selection fell from 16.2 to 0.3 ms median and 16.6 to 0.4 ms p95.
Two-hop neighborhood queries took 0.2 ms median in both versions, with
p95 from 0.3 to 0.2 ms. Both comparisons returned identical data.
All 17 focused tests passed with 312/312 lines and 313/313 branches
in the popup and three services.

### Admin parameter changes (MSC-146)

Angular `7d24d9eee` follows the existing Base table storage transaction
for a section change and its history. Before the fix, saving Matching
and Profile together dropped the Matching edit. Two other regressions
left a nested editor open after dismissal and requested the previous
section's history under the new admin after a profile change. All three
tests now pass. The adapter argument order from `150a33d29` is unchanged.
Seed and saved sections both carry the latest version, including a revert
which creates a new version. Version selection now reads the seven current
sections. The template does not have this parameter editor.

Headless Chrome 159 compared the local service against `a52af802c` using
seven sections with 300 versions each, a memory-backed repository and
100 operations per sample. Save and revert both fell from 0.026 to
0.003 ms median. Save p95 fell from 0.029 to 0.004 ms and revert p95
from 0.027 to 0.004 ms. Results agreed after ignoring timestamps.
These timings exclude IndexedDB and transport delays. The nine focused
specs passed 66 tests with 372/372 lines and 459/459 branches.

### Moderation queue and scope (MSC-146)

Compared with `150a33d29`, Angular `f50a8fb0c` uses the Go queue's
ascending identifier order for both sorting and the exclusive cursor.
The former locale sort skipped `feed:A` in the mixed-case regression.
The local repository indexes IDs for the lifetime of the immutable item
table. SmartList keeps its current row updates. The memory write hook
consumes the decisions before persistence and uses the existing event
index for host and participant projections. Approval matches the Go
worker's oldest-first order and limit of 100. Settings changes and
message acknowledgement preserve unrelated row references. The template
has no moderation queue.

Headless Chrome 159 compared with `7d24d9eee` on 300 posts, 60 alternating
samples of 100 operations after 20 warmups. Reading a subsequent page
of 20 took 0.006 to 0.001 ms median and 0.007 to 0.002 ms p95. Applying
one approval in the memory write hook took 0.200 to 0.002 ms median and
0.203 to 0.003 ms p95. Both outputs matched. These measurements exclude
database storage, UI rendering and network time.

Angular `ab95c9d17` also stops late settings responses from reopening a
dismissed popup and clears the draft on workspace changes. The two
focused runs passed 33 and 41 tests with 423/423 lines and 535/535
branches. Two uncovered V8 statements map to the popup class declaration
at line 56.

### Home decks and filter menus (MSC-146)

Work ratings live on the existing SmartList cards. A keyed update changes the
rated campaign and its details. Work and Community ignore rating submissions
from cards loaded for an earlier profile. The Community score still belongs to
the provider across multiple offers. The Home filter keeps its editable copy in
the popup and uses the existing profile catalogs. The old Home catalogs had no
remaining readers. The 72 focused tests covered all 392 lines and 254 branches
in the two decks, Work store, filter popup and helpers, Home module and static
data. The main Dating Home component is still in progress.

The Home template already delegated card gestures and ratings in frontend
6128bf11b, before the move to angular/ in 150a33d29. Components e04e1bd
includes the pair split controller and its touch tests. Home no longer installs
three unused window listeners, runs the legacy image timers or ships styles for
the retired markup. The active SmartList callback still records the rating with
its criteria and social context. A late preload used to set a new profile's
loaded count to 99 instead of 1 in the regression test. Only the current
preload may now update the count or finish loading. All 33 focused frontend
tests and 52 shared card tests passed. Template has no equivalent product deck.

Headless Chrome 159, 300 cards, alternating runs, 20 warmups and 60 measured
batches. Times are milliseconds per operation, median / p95. Comparisons use
ab95c9d17 for Work and b42721ee9 for Dating. The benchmark checked the same
image sequence and scores. It excludes network and paint.

| Operation | Before | After |
| --- | ---: | ---: |
| Work store, ten campaigns after 300 loaded | 0.036 / 0.038 | <0.001 / 0.001 |
| Work rating including the keyed patch | 0.001 / 0.002 | 0.001 / 0.002 |
| Dating cursor away from the next page | 0.005 / 0.0055 | <0.0005 / 0.0005 |
| Dating single, choose next 12 images | 0.058 / 0.062 | 0.006 / 0.008 |
| Dating pair, choose next 12 images | 0.010 / 0.012 | <0.002 / 0.002 |
| Dating single, first 295 images already loaded | 0.700 / 0.713 | 0.013 / 0.019 |

The preload window now reads the candidate list once and stops at the loaded
rows. Locally minified Home source sizes dropped from 64,207 to 43,452 bytes
for TypeScript transpiled with esbuild and from 18,331 to 2,837 bytes for
compiled Sass. These isolated sizes exclude Angular bundling.

### Dating Home filters and profile changes (MSC-146)

The Home page now checks the SmartList abort signal and the active query
after asynchronous loads. Before the fix a cancelled page issued a second
request and a previous profile could return a card after a switch. A third
regression test caught a lookup for the first candidate instead of the
viewer while the viewer was missing from the directory. Profile status,
support and settings responses now stay with their originating profile.
Concurrent first-page reads share one request until the stack is reset.

Home and the local adapter use the same filter predicate and profile facets.
The height range follows the local implementation in 6128bf11b and Go
home_game_filters.go in 69eef9f. Public overlay fields still follow the
catalog. Template has no Dating deck. The six focused suites passed 118 tests
with 865/865 lines and 824/824 branches in the four target files. V8 also
reported 956/958 statements with both misses on the Home class declaration.

Headless Chrome 159 compared 2547768b2 with 9e1aaf9d1 using 300 profiles,
20 warmups and 60 measured batches. Card slides and filtered IDs matched.
Median / p95 milliseconds, excluding network and paint.

| Operation | Before | After |
| --- | ---: | ---: |
| Prepare slides for ten cards | 0.097 / 0.100 | 0.020 / 0.027 |
| Filter 300 local profiles | 1.025 / 1.050 | 0.400 / 0.425 |

### Side menu links and account confirmations (MSC-146)

Both Go and local feedback notifications link to `feedback=true`. Since
3978a61c4 the side menu had cleared the collection name instead, leaving the
link active on a subsequent visit. It now consumes the actual parameter and
retains unrelated parameters and fragments. The lazy rating and shared asset
flows check the current profile after awaiting their dependencies.

Account actions use the existing settings account ID and SessionService
identity. A group profile switch on the same account stays valid. In tests,
an old confirmation could submit the new account ID to the delete or logout
service and a late response could log out a replacement session. Reactivation
callbacks now check the original session and hydration version. Tests use
service doubles and exercise the real dialog store for reactivation.
The menu dispatches shortcuts directly to the existing stores with the
disabled checks from the menu model. Tickets remain available offline.

Template has no matching product menu. The 12 local suites passed 148 tests.
The side menu component is still in progress at 404/962 lines and 460/986
branches. Its session, navigation, presentation and popup helpers reached
32/32 lines and 76/76 branches.

### Side menu counters and navigation (MSC-146)

Angular frontend 5577f287b reuses the active profile and computed menu totals.
The bell retains its own revision and the active popup still receives only
inactive activity counters, following frontend cd7208e20. A late interface
mode save failure stays with the initiating profile. The global popup
listener and the navigation effect both requested the same module in
db4efd341. The effect now owns the request. The shared adapter already
reused the pending download. The template has no equivalent product menu.

All 194 targeted tests passed, including Angular deferred popup loading and
session, notification, overlay and profile changes. Six measured files reached
1,094/1,094 lines and 1,123/1,123 branches. V8 reports three uncovered
statements on the component class declaration. In isolated headless Chrome
159, recomputing admin menu counters and the avatar badge for 300 profiles
gave identical values before and after. Median and p95 went from 0.08 and
0.12 ms to 0.04 and 0.06 ms across 60 alternating batches after warmup.
This measures computation only, excluding rendering and network time.

### Feedback participant and organizer lookup (MSC-146)

Frontend bda8b1472 extends the event positions introduced in 4b8bf3ce1
to include received feedback. Selecting one organizer event now converts
only that record. Page counts and detail share target selection. Local
lists no longer format detailed cards or rebuild the user index for each
event. Legacy answer IDs retain the first matching answer by target.
The demo seed reuses its user index and membership summary.

The new hidden-host test failed before the fix. With a roster containing
only a hidden host, local feedback offered an unrelated demo participant.
The behavior now follows the participant rule in MSC-148.05.3, frontend
a05acf1eb and Go 42273ad. Demo sampling remains available for an absent
roster and a visible host. Template has no event feedback implementation.

All 44 focused tests passed. The feedback contract, mapper, seed builder,
seed repository and page converter reached 722/722 lines and 863/863 branches.
The popup itself is measured separately. Isolated headless Chrome 159
compared identical outputs against 5577f287b in 60 alternating batches.
For 300 events and 300 users, local page preparation dropped from
24.3 to 0.4 ms median and from 36.1 to 0.6 ms p95. Median lookup for
300 received batches went from 0.067 to 0.005 ms. Restoring 300 legacy
answers went from 0.13 to 0.06 ms. These timings exclude network and UI.

### Feedback errors and popup lifetime (MSC-146)

Frontend cf48ec1b2 removes the optimistic HTTP fallback from 3978a61c4.
The Go feedback controller accepts note, remove and restore. The existing
dialogs can now show their failure state. A failed detail load keeps the
event pending. Only a successful empty result moves the view to Feedbacked.
Four HTTP regression tests failed before the fix. All nine passed after it,
covering 67/67 lines and 61/61 branches in the two services.

Frontend 0fea21636 ties the popup to its current selection and respects
SmartList cancellation and campaign changes. Confirmation retains the
original profile. Five tests reproduced stale updates before the fix.
The only producer and consumer of the submission signal were in this popup,
so it now patches the row and forwards the badge delta directly. The shared
FeedbackStore still handles external counter changes and service reviews.
All 69 focused tests passed, including a mounted SmartList. The event popup,
store and contract reached 650/650 lines and 711/711 branches. Template
has no corresponding feedback flow.

### Saved feedback and service ratings (MSC-146)

Frontend da497b29b fixes two failures in the evaluation popup introduced
in 150a33d29. A late save closed a subsequent selection and teardown
could read the cleared rating. The submitted view now shares the existing
trait label index. FormFlow reads option palettes from configuration
instead of interpreting text for each answer. The separate seed operation
continues to use the original impression tags. Template has no matching UI.

The five focused specs passed 51 tests with 290/290 lines and 356/356
branches across six files. The catalog check passed 20 tests across three
specs with 143/143 lines and 26/26 branches in app-static-data.ts.
In isolated headless Chrome 159 the serialized FormFlow model for 300 cards
matched 0fea21636. Across 60 alternating batches after warmup the median
fell from 1.38 to 0.24 ms and p95 from 1.52 to 0.36 ms. These timings
measure model creation only.

### Local feedback and evaluation writes (MSC-146)

Frontend `e5ae2c67e` uses the existing viewer/event key, event index and
case batch. Two detail opens and two submissions previously made eight
full feedback history reads in `da497b29b`. The same test now records zero.
The local path rejects empty submissions as Go already does and checks the
persisted answer before reporting success. The HTTP action payload is unchanged.
The Template has no corresponding event feedback feature.

All 150 focused tests passed, including visibility, Mingle, organizer counters,
case changes and an event lookup with 300 unrelated events. The nine feedback
files measured 1,094/1,094 lines and 1,132/1,132 branches. The event repository
test was included, its file is tracked separately.

Headless Chrome 159 compared identical results from both repositories for 300
states in 60 alternating batches after 20 warmups. The single lookup median
fell from 0.040 ms to below 0.001 ms (p95 0.041 to 0.001 ms). An intermediate
full-list result increased from 0.055 to 0.060 ms. After avoiding temporary
entry pairs in the visibility filter, the final full-list comparison was
0.040 ms median and 0.050 ms p95 on both revisions.

### Profile support and visible answers (MSC-146)

Frontend `d9ddce4b3` covers the support popup, feedback and reporting.
The two failing cases were submitting another account's draft and accepting
a previous asset report after switching context. The store already normalizes
the report context. Tracking that value also covers fields absent from the
old key. The unreferenced empty ProfileModule was removed. All 19 tests
passed with 203/203 lines and 178/178 branches. In `e312bfc74` the partner
integration and profile header tests passed 32/32 lines and 45/45 branches.
Base supplies the admin badge, the product adds member age and completion.

In `9025dca93` the contact profile and Home share the saved answer lookup.
The old viewer fallback dated to `e8aab6ef1`. Seed ownership and the first
saved answer rule are defined by `e752728c99` and the Home filter tests.
An account with one visible answer previously displayed ten. A new contact
also inherited the previous photo index. Both cases and an empty profile
failed before the fix. The contact response includes experiences, so the
unreachable second loading indicator was removed. Template has no matching
product popup. The 40 focused tests measured 203/203 lines, 232/232 branches.

Headless Chrome 159 compared the same basic rows from `e312bfc74` and
`9025dca93` with 300 experiences, 20 warmups and 60 alternating batches.
Median preparation fell from 0.040 to 0.010 ms and p95 from 0.045 to
0.010 ms. The earlier intermediate median was 0.005 ms.

### Contact data and demo startup (MSC-146)

Frontend `113d07f5e` passed 83 tests covering 410/410 lines and 276/276
branches across eight files. The contact popup reads the chat-access snapshot
since `cb1ef19ab8`. No caller used the separate contacts GET. The HTTP and
local save paths now share the same contact mapper, with no import from local
storage into HTTP. Each write returns a detached copy. Contact deletion
preserves the other blocked rows and updates the visible count. In headless
Chrome 159 the repository deletion of one of 300 contacts with two methods
each took 0.016 ms median and 0.018 ms p95, down from 0.040 and 0.044 ms in
`9025dca93` (20 warmups, 60 alternating batches, 50 operations each, identical
returned rows and count, in-memory writes with a stubbed visibility predicate).

The last writer of the bootstrap event registry was removed in `54f232e55`.
The other registry copies had no readers. Demo contacts now use the user table
directly. The Work seed uses eventKeys and skips missing campaign or user
references and incomplete event rosters. Tests check retained edits, empty
selectors, admin progress, notification counters and incomplete Work data.
The isolated empty-selector case stubs payment fixtures requiring omitted
accounts. The ordinary bootstrap cases include them. Template uses Base chat
access and has no matching product contact editor or Work seed.

### Contact menu and account changes (MSC-146)

The product popup uses SmartList's visible item key for actions, the existing
chat access snapshot for page reads, and ContactsMapper for stored rows.
Template has no corresponding address book. The popup retains the failed delete
rollback from 4b8bf3ce1. Tests against 113d07f5e reproduced a stale deletion,
a late save replacing another account's list and 300 display conversions
on a single edit. The service still accepts the entire sorted address book.
On 300 two-method contacts in headless Chrome 159 the median preparation
time before submission fell from 0.40 to 0.06 ms and p95 from 0.48 to
0.08 ms with identical payloads. These timings exclude transport and rendering.
All 34 focused tests passed including an Angular SmartList render and a failed
read followed by reopen. The popup and chat access store covered 469/469
lines and 378/378 branches.

### Profile impression snapshots (MSC-146)

The impressions popup from 150a33d29 now shares the existing profile store
snapshot across its view and pulse effect. The store already copies the snapshot.
The popup uses the shared clone function for the embedded profile fallback and
the realtime converter for marking a snapshot seen. Template has no impressions
popup. The regression test measured 19 reads on opening before the change and
one after, with zero extra reads on photo and trait selection. The closed popup
skips reads until opened. Closing still clears the previous profile's flags.
Headless Chrome 159 compared the same view model after photo changes against
113d07f5e with four traits per section. Median and p95 went from 0.010 and
0.012 ms to 0.001 and 0.001 ms respectively, excluding DOM rendering.
The two focused suites passed 11 tests with 210/210 lines and 235/235 branches.

### Followed event counts (MSC-146)

Angular demo data uses the existing event index to visit each logical event
once per counter update and applies its visible copies only to subscribers
of the relevant organizer. Duplicate records use the last visible copy in
event table order. Temporary recipients and deadlines belong to that write.
There is no second persistent index. The expiry effect now clears the timer
on destruction as well as rescheduling. The organizer selector from d9a96e365
still reads followedMembers and uses the existing local delay helper.
Template has no equivalent. The HTTP tests verify one GET for members
and one POST per requested change.

Against 82b9a09e7 with 300 users and 300 events in headless Chrome 159,
the median update for a fresh table fell from 1.55 to 0.45 ms (p95 1.60
to 0.50). Reusing the index took 0.35 ms. With everyone following one
organizer it went from 21.9 to 5.2 ms (p95 22.2 to 5.3).
Unchanged data took 0.10 ms in both versions. All outputs matched.
The 67 focused tests passed including event repository integration and
location bootstrap. Five files covered 102/102 lines and 97/97 branches.

### Demo account preparation (MSC-146)

Angular now computes event counters in one pass, uses the existing asset
owner index and groups active tickets once by holder. Clearing an onboarding
profile also clears its watchlist, campaign and case counters. Regression
tests reproduced all three issues against 9e0e6199e. Profile experience rows
are already copied by their builder. The workspace contract exposes the Base
AccountProfile and its types alongside the product DTO as in fef419a03.
Template has no corresponding demo seed or workspace DTO.

In headless Chrome 159 the same 300 events took 0.100 ms median and 0.125 ms
p95 for counters, down from 0.525 and 0.850 ms. Across 300 users and tickets
the median fell from 1.74 to 0.04 ms and p95 from 2.38 to 0.06 ms with
matching counts. All 67 focused tests passed. The five account files covered
359/359 lines, 305/305 branches and 409/409 statements.

### Demo event initialization (MSC-146)

Angular skips the event build when the populated table is already initialized.
On a fresh run, the comparison accounts for the moderation field added by
the write hook in f50a8fb0c. Changed fixture data still updates and custom
events keep their position. Feedback uses one owner projection instead of
cloning every event twice. Its event-only subset keeps the type check
from 150a33d29. Template has no equivalent seed.

A missing end time now falls back to four elapsed hours even with a malformed
start. The roster retains its seeded stride, moving on to the next sequence
when it would repeat early in pools divisible by three. Removed the unused
tournament group picker. The 60 focused tests passed, including content
moderation, with 457/457 lines, 255/255 branches and 499/499 statements
across the four files.

With 300 records and 50 owners in headless Chrome 159 the feedback queries
returned identical records against 681acc2ed. Median and p95 fell from
0.075 and 0.090 ms to 0.030 and 0.070 ms. Repeated initialization went
from 5.8 ms median to below the timer resolution with no build call.

### Angular demo inbox, participants and events (MSC-146)

Opening a demo inbox reads the recipient directly from the users table
and prepares invitations only for that member. The 34 focused tests passed
including missing image data and the unread count after reopening the inbox.
The notification builder and repository and generated image catalogue helper
covered 81/81 lines and 85/85 branches.

The 50 fixed demo profiles and the chat builder's ID lookup are shared with
the event builder. The live user table stays independent. The four Explore
examples moved at runtime since 6128bf11b now start under the same owners.
The lifecycle examples from 039bd4468 use a keyed lookup. The event mapper
and demo data share the scoring formula from 54f232e55. Only the demo adds
participant traits and average affinity. Sub-event generation now receives
the actual times and maximum capacity directly. Its former lookup tables
and capacity-string parser have no other application caller.
Template has no matching event or demo logic.

In headless Chrome 159 the full demo event collection matched c945266a0
including participant order, slot records and scores. Median preparation time
went from 6.0 to 5.5 ms. The p95 varied across runs, measuring 13.0 and
12.6 ms in the final 100 samples. All 95 targeted tests passed. Four files
reached 257/257 lines and 256/256 branches. The main event seed builder
still had five lines and 52 branches to cover at this checkpoint.

### Local slot schedules and demo profiles (MSC-146)

The event repository (a8ccfc27e), demo generator (9609bd655) and calendar
mapper (db4efd341) share the occurrence and replacement rules. They keep
their own date windows, stored membership and display duration for events
without stages. Closed overrides suppress ordinary slots even without a
replacement. Appointments call the same existing UTC date generator directly.
Template has no matching event scheduler.

Reusing profile affinity exposed a bug from 6128bf11b. New demo identities
inherited the source profile's score. A focused test reproduced 42 instead
of 560496. Only a newly generated identity recalculates the score. The
existing demo event scores, dates and membership still match c945266a0.
The event generator now uses the shared date and clock formatters.
Headless Chrome 159 measured a median of 1.8 ms instead of 6.2 ms and
p95 of 6.1 instead of 9.9 ms across 100 samples after warmup.

The 128 targeted tests passed. The two seed builders, slot projection
and appointments covered 779/779 lines and 821/821 branches. The event
mapper and repository remain partial. Their focused data replaces the
previous estimates where the executable line maps changed.

### Local event cards and calendars (MSC-146)

Frontend 116d9e39a keeps pending tournament group counts through detail
editing. The original parallel converters from 9609bd655 diverged when
794570847 added pending groups. Both projections now use the same DTO
normalization. A local calendar day also stays on the selected date west
of UTC. There is no equivalent event editor in Template.

The mapper prepares stored stage counters once per query and computes the
timeline and advancement counts once per template. Calendar aggregation
counts starts and ends instead of scanning all slots for every cell.
With 300 slots, headless Chrome 159 produced identical results to 785f4e887
on the benchmark inputs. Weekly median and p95 in ms went from 0.313 and
0.513 to 0.225 and 0.263. Monthly values went from 0.150 and 0.200 to
0.138 and 0.150. Projecting 300 two-stage occurrences went from 2.8 and
3.0 to 1.9 and 2.1.

All 149 focused tests passed, including 624/624 lines and 1,005/1,005
branches across the event mapper and activity contract. All 30 mapper
tests also passed in America/New_York.

### Demo chat rosters and transcripts (MSC-146)

Frontend eb6343c7c reads accepted participants once per event for the
main, optional and tournament channels. It selects only the viewer's team
from the original draw order. A 300-person regression reproduced three
roster reads for two stages before the change. The original catalogue
snapshot from 176d17590 still feeds moderation independently of live
messages. The new tests cover edits, read receipts, pagination, missing
participants and red counters. Template uses the Base contact seed and
has no tournament or moderation seed.

In headless Chrome 159 the median and p95 in milliseconds for 300 members
in 50 teams went from 0.280 and 0.293 to 0.013 and 0.020. The separate
300-event case stayed at 0.5 median with p95 moving from 0.6 to 0.7.
Preparing 294 messages went from 9.7 and 10.3 to 0.4 and 0.6. Merging
300 records in memory went from 3.4 and 3.6 to 0.5 and 1.0, replacing
them from 6.2 and 7.4 to 1.0 and 1.1. Outputs matched 785f4e887 on the
benchmark inputs. All 45 targeted tests passed with 292/292 lines and
241/241 branches in the chat seed builder and repository.

### Workspace demo identities (MSC-146)

Frontend eefda8fe4 replaces display-name lookups introduced with the
Work and Community fixtures in 96ea22af1. Three tests reproduced startup
failures after a rename. The fixture name now selects the original demo
account. Campaigns use its Work profile ID, while cases, announcements and
services use the account ID. The MongoDB fixtures already distinguish the
two. Existing groups retain their saved membership. Template has no
matching workspace fixtures. The unused SeedCleanupService had no callers
after the bootstrap consolidation and was removed.

The 87 focused tests passed with 175/175 lines and 133/133 branches across
13 files. Headless Chrome 159 matched the original group data from
eb6343c7c. Fresh group construction stayed at 0.66 ms median. Reopening
existing groups dropped from 0.64 ms median to below the timer resolution
and from 0.92 to 0.02 ms p95.

### Profile rankings and incremental help content (MSC-146)

Frontend `643ed3e9a` preserves the ranking rules from `d04704314` and constructs
each ranking once. Existing impressions can load without activity counters.
The focused run passed 35 tests with 48/48 lines and 47/47 branches.
For 50 profiles, headless Chrome 159 returned the same rankings as `eefda8fe4`.
Median/p95 time fell from 2.7/2.9 to 1.4/1.5 ms.

Frontend `a2031d927` keeps the policy refresh from `a337d128f` and restores the
English fallback after German was loaded first. Reopening the same language
previously mapped 240 stored Work and Community documents and triggered a
write. It now skips both. Tests include edited guides, missing translations,
legacy storage and registry upgrades. All 34 passed across five suites with
423/423 lines and 649/649 branches across four implementation files.
The template has no corresponding workspace data or registry seed.

Headless Chrome 159 compared Work help against `643ed3e9a` with identical
records, alternating order, ten warmups and 50 measured batches. English-only
initialization stayed at 0.058/0.100 ms median/p95 and repeat time fell from
0.060/0.070 to 0.005/0.010 ms. For all four languages together, initial
construction rose from 0.25/0.45 to 0.35/0.60 ms and repeat time fell from
0.300/0.525 to 0.025/0.050 ms. These timings isolate the repository merge
and exclude IndexedDB writes.

### Local demo asset requests and membership (MSC-146)

Frontend `59e01c511` retains the MSC-57 demo templates and owner order from
`6a5cd7fdc`. Three regression tests failed on `a2031d927` with partial user
lists, delayed owners and repeated writes. The owner index now limits fixture
replacement and the existing date formatters supply the same time labels.
50 tests passed. The two asset files covered 132/132 lines and 107/107 branches.
For 50 assets Chrome 159 measured initial creation at 4.2/4.5 to 0.3/0.5 ms
and repeated reads at 0.03/0.05 to 0.01/0.02 ms median/p95. Both versions
produced identical demo data across 50 measured batches after ten warmups.

Frontend `6fc271cca` keeps the authoritative saved membership buckets from
`117a43e31`, including empty groups. Local initialization now uses the same
event membership projection as live updates from `5cdd714c5`. Reload previously
counted organizer-only users against capacity and lost waitlist invitations.
A missing asset date could also throw during initialization. The focused run
passed 93 tests. The membership seed and mapper covered 361/361 lines and
434/434 branches. The events repository remains open at 1442/1858 lines
and 1359/2067 branches in this focused run.

Headless Chrome 159 compared the same demo events and 50 people on
`59e01c511` and `6fc271cca`. With six warmups and 20 alternating samples,
initial membership preparation fell from 2.6/3.4 to 0.8/1.1 ms median/p95,
and restoration from 1.0/1.2 to 0.4/0.6 ms. Results agreed on the normal
fixture. The check excluded asset preparation and persistence. The template
has no matching product-specific demo repositories.

### Local slot resource initialization (MSC-146)

Frontend `795fefbd7` keeps the event owner and booking rules from
`edbaf0865` and `2b12f1905`. It selects each admin's best event copy in
one pass, reads existing membership and event indexes, and copies each
resource once. Local route deduplication and minimum assignment quantities
remain specific to the demo. Missing timestamps and deleted bookings both
failed in focused tests before the fix. All 34 tests passed after the fix,
covering 261/261 lines and 219/219 branches of the resource seed. There is
no equivalent in the template.

Chrome 159 compared `6fc271cca` and `795fefbd7` using six warmups and
20 alternating samples with matching asset and resource records. For the
86-event fixture, median/p95 timing fell from 0.9/1.5 to 0.2/0.3 ms on
initialization and 0.6/0.9 to 0.1/0.2 ms on restoration. With 300 slots,
50 owners and 607 resource records it fell from 4.7/5.3 to 1.3/1.7 ms
and from 4.4/4.9 to 0.8/0.9 ms respectively. The measurements cover
in-memory preparation without database or UI work.

### Member list and organizer confirmations (MSC-146)

Angular revision `381e4147c` preserves the oldest accepted administrator rule
from `794570847`, including roster order for equal timestamps. The existing
roster summary now supplies that choice and the number of other managers.
A role or date change that can reorder successors invalidates the summary.
Member menus use the selected item's palette. Only the viewer's own
participation action needs to resolve a tournament stage.

The MSC-7 fallback that rewrote a roster had no editable caller left.
Chat and snapshot lists are read-only and following uses its own action.
The remaining editable lists use the owner-specific membership command.
Members and Activities reuse the confirmation introduced by `3ca823437`
for Explore and Feed. The template has no equivalent membership or following UI.

Focused tests reproduced stale confirmations, switched profiles during a
save, late invite, page and sync results after reopening, and a cached header
overwriting a pending count. All 293 tests in ten selected suites passed,
including a mounted popup with SmartList and Escape. The member popup covered
1,013/1,013 lines and 1,162/1,162 branches. FollowingStore covered 31/31
and 22/22. Activities still had 136 lines and 217 branches outstanding.

Headless Chrome 159 compared `795fefbd7` with this change on the same
300 members, including 30 administrators with distinct timestamps. The
50 alternating samples after warm-up produced equal results. Times are
milliseconds. The summary cost is paid once per new roster.

| Operation | Previous median / p95 | Current median / p95 |
| --- | --- | --- |
| 100 leave eligibility checks | 1.525 / 1.600 | below resolution / 0.025 |
| Group menu items for 300 rows | 0.160 / 0.240 | 0.120 / 0.160 |
| Initial roster summary | 0.002 / 0.003 | 0.008 / 0.013 |

### Activities counters and chat updates (MSC-146)

Frontend `ec86b48f5` uses the counter store's channel mapping for list
filters. The single-row template introduced in `176d17590` replaced the
old member lookup. The event menu reads one computed snapshot instead
of building the eight counts again for each item and the trigger.
Changing the viewer or the override signal invalidates the snapshot.

Frontend `028564cb8` fixes a dropped counter update. With the clock held
at one millisecond, applying two buckets with three pending items each
left the total at three on `ec86b48f5`. The chat signal now orders these
updates like the other ActivityStore changes. The thread and list share
the same calculation. Local and HTTP mapping preserve null metrics.
The event member picker uses the paged route. The old full roster call,
unused service chat resolver and unused message listener had no callers
after the shared transport migration. The live chat uses watchChatEvents.
The 257 focused checks covered all 631 lines and 766 branches of the
two chat services, chat contract, local thread mapper and both activity
stores. The 209 checks around the local repositories and thread passed
separately. The template has no equivalent workspace activity popup.

Headless Chrome 159 ran 50 alternating samples after warm-up. These
controller timings in milliseconds exclude DOM rendering. Each sample
measured batches of 100 operations with matching output. Counter tests
compare with `381e4147c` and chat patches with `028564cb8`. A message
patch in a room with 300 members now shares the roster and copies only
the updated record. For an ID-only message the source reads fell from
two to one.

| Operation | Previous median / p95 | Current median / p95 |
| --- | --- | --- |
| Event filters and trigger, stable | 0.170 / 0.190 | 0.010 / 0.020 |
| Event filters and trigger, changed | 0.190 / 0.230 | 0.030 / 0.040 |
| Room ID only | 0.230 / 0.350 | below resolution / 0.010 |
| Complete room key | 0.230 / 0.250 | 0.010 / 0.020 |

Frontend `4745ee4c8` verifies the current SmartList source before
applying a delayed chat patch. On `028564cb8` the old projection still
matched after the source changed rooms. Reopening Activities also cleared
the same list twice since `150a33d29`. The existing scroll reset now
clears it once. All 237 tests in nine suites passed, including deferred
drawers. The popup, its store and the chat and rating templates covered
1,679 of 1,679 lines and 1,876 of 1,876 branches. V8 reported 1,802 of
1,803 statements with a reversed source span at the Angular class
declaration. No coverage exclusions were added.
### Local chat and support counts (MSC-146)

Template `613cd048` and Base `a348f45` both mapped all profiles for a
single room. Base `3a243fa` populates member summaries by ID in the
existing users table. The workspace shares this operation and batches
event memberships separately. Frontend `ef7fa27c6` maps each room once.
Two rooms with the same membership owner previously returned the same
room twice. The single-room query and feed now preserve both identities.
Member pages use the existing profile mapper so the local block list
does not travel with a member.

Tests reproduced profile changes during service chat creation, case
persistence and manual reads. Missing owner IDs previously selected
another viewer's first matching room. The local lookup now requires the
viewer key, like Base. Event notices use the existing message index.
Moderation sends messages via the support session, including for blocked
accounts. Event and asset service IDs cannot enter the old blocked-account
message builder. Existing stored histories remain readable.

A read receipt dropped support case counts in both Base and the workspace.
Base `b469bd6` uses the existing counter delta operation for reads too.
The shared chat tests check deleted replies, group departures, blocked
profiles and archived history. The message upsert restores the chat key
even when an older history index is missing.

Headless Chrome 159 compared member projection against `4745ee4c8` with
300 synthetic profiles. The same results were checked across three cases.
50 alternating samples after warm-up, milliseconds per projection, no DOM.

| Room size | Before median / p95 | After median / p95 |
| --- | --- | --- |
| One room of two | 0.097 / 0.103 | below resolution / 0.003 |
| Twenty rooms of two | 0.113 / 0.207 | 0.007 / 0.013 |
| One room of 300 | 0.133 / 0.140 | 0.020 / 0.020 |

With Base `3e1f829`, 76 tests passed and its two local chat files covered
529/529 lines and 634/634 branches. The package was installed and checked
in frontend `7f58b4ef4` (111 tests, 609/609 lines and 693/693 branches
across the local service, repository and mapper) and Template `63abbfc`
(12 tests).

### Local checkout baskets

Frontend `76d873bab` uses the Base table update transaction. With two simultaneous
saves on an empty IndexedDB table, Chrome retained one owner on `7f58b4ef4`
and both on the new revision. Expiry rechecks payment state in the transaction.
The mapper and store cover 187/187 lines and 261/261 branches in 62 tests.
The 13 related event suites passed all 204 tests. Template has no event checkout.
Pricing uses the shared summary from `da7faa0ad` with the review separator.

Headless Chrome 159, 300 synthetic baskets, 10 warmups and 50 alternating samples,
median / p95 in ms. Both versions returned the same selections and reservations.
IndexedDB still deserializes the table entry. Only selected records are hydrated.

| Read | `7f58b4ef4` | `76d873bab` |
| --- | ---: | ---: |
| Single basket | 0.7 / 1.1 | 0.5 / 1.1 |
| Twenty events | 0.7 / 2.5 | 0.5 / 0.7 |
| Viewer and reservations | 1.2 / 4.7 | 0.4 / 0.6 |

### Local Activities page

Frontend `797d00897` applies the Explore page read from `0e0b4dbb2` to Activities.
The previous implementation started one IndexedDB read per event. The regression
test observed 20 reads for 20 events on `76d873bab` and one on the new revision.
The page keeps viewer counters, organizer avatars, payment precedence, order and
cancellation. Obsolete local counters left over after `681acc2ed` had no application
callers. Trash and restore checks now use the same event pages as the UI.
Template has no matching event repository. All 208 tests in 13 suites passed.

Headless Chrome 159, 300 baskets, 20 events, 10 warmups and 50 alternating samples.
With the same in-memory page projection and no simulated route delay, median / p95
was 6.7 / 10.4 ms before and 0.7 / 6.7 ms after. Page results matched.

### Local join and reservation checks

Frontend `b5e1fa5eb` reads an invitation through the event index and uses the
saved or previously read selection. On `797d00897` the guest payment test
observed two reads for one saved selection. It now observes one. Supplying
a fresh selection for a new guest needs no prior read. Tests cover retries,
changed prices, currencies and quantities, closed registration, waitlists,
VIP eligibility and account and group boundaries. Template has no equivalent.

The existing member summary from `388c62698` retains first visible records by
user only on demand. Seed IDs and runtime IDs differ. Replacing the table
invalidates both counts and member references as before. All 379 tests in
20 related suites passed. The member repository covers 418/418 lines and
379/379 branches.

Chrome 159, synthetic 300-member roster and 300 slots, 20 warmups and 50
alternating samples. Median / p95 in ms per operation, with matching results.
A full deadline selection now reads 300 slot IDs instead of 45,450.

| Operation | `797d00897` | `b5e1fa5eb` |
| --- | ---: | ---: |
| Deadline without slot | 0.0009 / 0.0010 | 0.0007 / 0.0009 |
| First slot | 0.0008 / 0.0014 | 0.0008 / 0.0012 |
| Last slot | 0.0014 / 0.0018 | 0.0020 / 0.0024 |
| Last ten slots | 0.008 / 0.009 | 0.004 / 0.004 |
| All slots | 0.130 / 0.140 | 0.045 / 0.055 |
| First member lookup | 0.019 / 0.024 | 0.014 / 0.029 |
| Repeated lookup | 0.0125 / 0.0205 | <0.0005 / 0.0005 |
| Cold counts only | 0.00867 / 0.010 | 0.00867 / 0.00933 |

### Slot formatting and campaign saves

Frontend `3be1b9231` reuses the Components clock formatter for missing slot
labels. Chrome 159 compared every output over a daylight-saving transition.
For 20 labels, median / p95 went from 1.3 / 1.4 ms on `797d00897` to below
0.1 / 0.1 ms. For 300 labels it went from 18.8 / 33.7 to 0.6 / 12.7 ms.

Frontend `9c6ec21a1` puts the campaign check from `96ea22af1` on the event
editor's actual save path. On `3be1b9231` the local save let a participant
link an event. The existing Go EventSync and ValidateEventCampaign rules
require ownership and publication on new links. Existing links still allow
edits after unpublishing. The unused snapshot method and its detail request
had no production callers. The replacement tests exercise the editor save,
including failed writes. Template has no campaign or event adapter.

The Work list now checks membership by its existing community ID. It projects
only the page after sorting. A one-row test previously converted seven rows.
Chrome 159 compared identical 20-row pages from 300 campaigns with attachments.
Date sort went from 1.1 / 1.8 to 0.1 / 0.2 ms and distance sort from 1.1 / 1.3
to 0.1 / 0.2 ms. Both benchmarks used 10 warmups and 50 alternating samples.

Eight focused suites passed all 260 tests. The campaign service and mapper
cover 101/101 lines and 152/152 branches. The HTTP events service covers
369/369 lines and 1,009/1,009 branches.

### Event service routing and checkout

Frontend `10d3ecd8d` removes unused Angular list reads and legacy checkout
methods. The consumer change in `312cf3c14` left event payments on
`payEventCheckout` and resource reservations on `authorizeCheckout`.
The callers of repository-level lookups still use them directly. The separate
tournament reads remain part of the service contract as documented in
`175e3ee8c`. The stage screen makes one snapshot request. Template has no
product event service. No Go route changed.

Eight targeted suites passed 258 tests after the removal. The HTTP adapter
covered 344/344 lines and 999/999 branches. After sharing route selection
and checkout address validation, all 18 facade tests passed with 106/106
lines and 69/69 branches. Checks include cancelled requests, invalid
addresses, calendar overlap, trash pagination, provider and slot forwarding
and preserving event counters. The local adapter still has uncovered paths.

### Local watchlist and event membership

Frontend `71b18c176` preserves subscriptions across editor saves and checks
availability recipients against the event roster. Two service regressions
failed on `10d3ecd8d`. The editor projection omitted subscriptions, and a
record marked accepted for its viewer could suppress other watchers.
The Go watch worker checks membership for each recipient. The existing
visibility filters from `b580299dc` still apply. The local service now
removes participants from one temporary recipient set. No second stored
index or new transport is involved. Template has no corresponding feature.

The three targeted suites passed 66 tests including restoration, refunds,
republication and badge directions. Headless Chrome 159 measured the
availability method with 300 accepted members, a stub notification sink
and deterministic IDs, alternating revisions for 50 warm samples. For
300 outside watchers the median fell from 0.43 to 0.02 ms and p95 from
0.45 to 0.03 ms. For one watcher the median went from 0.0022 to 0.0030 ms.
The IDs and order matched for ordinary records. These measurements omit
storage, rendering and delivery.

### Tournament outcomes and local event coverage

Frontend `7585d0c4a` shares the roster for start, review and finalization.
It preserves the split between manual notices and system results from
`150a33d29`. Finalists come from the selected stage. A final no longer
reads group members again or searches the winners array for every player.

In isolated Chrome 159 the median time for constructing notices for 300
participants fell from 0.433 to 0.067 ms for the final and from 0.400 to
0.083 ms for advancement. For ten finalists it fell from 0.014 to 0.004 ms.
The comparison with `71b18c176` used 50 warm samples per revision with
deterministic IDs and a stub sink. Recipients, order, kinds, payloads,
messages and sender names matched. The test also checks the event counters
and the order of manual and system notifications separately.

Frontend `8476d0f2a` reuses subevent IDs across checkout and removal,
and shares recipient selection for membership changes while keeping blind
events private. The active basket query excludes cancelled reservations.
The 12 targeted suites passed 264 tests with 903/903 lines and 1084/1084
branches for the local event service and 264/264 and 486/486 for its mapper.
A fresh asset service check passed all 12 tests with 130/130 lines and
98/98 branches. No Template event implementation or shared package changed.

### Local external invitations

Frontend `074c721f1` replaces two full Explore projections from
`150a33d29` with the existing event index and the same visibility predicate
used by the list. An external link still checks both parties. The public
join path skips loading the roster. A direct invitation retains the
membership, capacity and workspace checks. Template has no partner event
flow. The 21 related suites passed 421 tests. The local integration service
covered 78/78 lines and 91/91 branches. A test checks duplicate event copies
alongside 300 unrelated records and detects reads outside the selected ID.

Headless Chrome 159 compared the visibility check against `8476d0f2a`.
For 300 public records with the target last, the median including a fresh
index was 0.08 → 0.02 ms. Reusing the index gave 0.062 → 0.00006 ms
averaged per lookup within each sample. There were 50 warm samples after
20 discarded samples. These timings exclude persistence and invitation
delivery.

### Participant slot visibility

Frontend `db666a7f7` and Go `f56a4b1` resolve generated tournament groups
with the same owner IDs as the tournament screen. The local seed and the
leaderboard use the event and stage prefix, while the filters inherited
from `150a33d29` and `69eef9f` only looked for bare IDs. Both regression
tests returned zero slots before the fix. The template has no tournament
roster or participant slot filter.

Angular reuses the accepted set in the existing membership index. A slot
participant bypasses stage and group checks. Tests cover partial participation,
manual group deletion, both generated ID formats, organizer-only records,
calendar status changes via the actual repository writer and leaving a room.
All 425 tests across 21 suites passed. The local members repository reached
408/408 lines and 375/375 branches.

Headless Chrome 159 compared the filter with `074c721f1` on 300 slots with
three stages each. Median milliseconds across 50 warm samples after ten
warmups were 0.77 → 0.03 for joined slots, 0.73 → 0.43 for empty rosters
and 0.80 → 0.50 for partial participation. The compared outputs matched.
These measurements exclude storage and rendering.

### Local event updates and live list queries

Frontend `3b0a2cd66` uses the existing event index to resolve feedback
administrators in table order, including padded event IDs. Resource counts
and watches retain the index. Missing stages skip the write entirely.
Status, topic and nonnegative count normalization now use the event details
mapper. The only change for nonfinite resource or stage counts is that
positive infinity now becomes zero.

After `c945266a0` and `10d3ecd8d`, the runtime bulk event queries and the
separate trash list wrapper had only test callers. The bootstrap test now
compares bulk and individual reads through the actual seed repository.
The trash tests exercise Activities pages. The template has no equivalent
event, campaign or seed flows.

All 457 tests in 22 focused suites and the separate seed handoff test passed.
The event index and mapper covered 293/293 lines and 512/512 branches.
In headless Chrome 159, median administrator selection on 300 events
was 0.010 → 0.030 ms with index creation and 0.009 → 0.00026 ms with a
warm index. A repeated resource update on the same table went from 0.020 ms
to below the timer resolution for a ten-operation batch. This compares
repository work only against `db666a7f7` with in-memory writes.

### Local Activities and Explore pagination

Frontend `12d57a475` shares the sorted boundary search previously used by
article pages (`bd1c53bec`) and time ranges. Activities and Explore compute
the sort key once per row and binary search the sorted results. Calendar
views still return the entire range. Distances use the shared ActivityUtils
calculation with the existing two rounding steps. Template has no equivalent
event, article or local time-range repository.

An out-of-range timestamp reproduced a RangeError. An event without dates
returned page one twice because Infinity became null in the cursor. Invalid
stored dates restart at page one. Missing event starts now sort with a finite
zero key so pagination advances. All 487 tests in 24 suites passed, including
the ten combinations of Explore view and order. The shared collection helpers
and article repository covered 174/174 lines and 207/207 branches.

Headless Chrome 159 compared all 15 pages and cursors against `3b0a2cd66`
for 300 dated records, with identical output. Median second-page times over
50 samples after 20 warmups were 2.3 → 0.2 ms for Activities and 3.3 → 0.2 ms
for Explore. For ten Activities records the result was 0.035 → 0.005 ms.
The benchmark supplies preselected records and excludes storage, coordinate
resolution and rendering.

### Local photo feed

Frontend `e10ea9ca1` follows Go's `feedDetails` and `FeedEventOptions` for
selected event IDs and workspace scope. Previously the local create path
from `150a33d29` projected all choices. A test with 300 unrelated events
verifies that repeated IDs normalize only the two copies of the chosen event.
The picker and photo list use the sorted page boundary. Only returned photos
have their image metadata normalized. Cancellation after hydration and bad
coordinates now prevent a seen acknowledgement. Template has no photo feed.

The 498 tests in 26 suites passed. The photo feed service, repository and
mapper covered 110/110 lines and 121/121 branches. Headless Chrome 159
compared 15 pages against `12d57a475`, with identical contents and cursors.
The second page of 20 out of 300 posts took 0.25 → 0.10 ms, with 50 measured
samples after 20 warmups, excluding storage and visibility checks. A separate
Chrome IndexedDB check used the Base storage methods and overlapping writes.
It retained 300 distinct eligible views, omitted own, deleted and unpublished
posts, and kept a second viewer's single view separate.

### Tournament saves and Mingle rounds

Frontend `983f25422` narrows invitation cleanup and slot generation on snapshot saves to the saved event. Initial membership synchronization still materializes all scheduled parents. The regression with 300 unrelated events failed on `e10ea9ca1` because those events were normalized on each resync. Existing runtime owner keys still need a prefix check for slots without a stored event. Matching rows share a single copy on change. Each manual group stays scoped to its own owner and stage. The shared stage projection now follows Go `countStageGroups` across empty stages. Mingle projects the tables with their round. No corresponding product feature exists in the template.

The 26 focused suites passed all 505 tests. The event mapper covered 271/271 lines and 492/492 branches. The events repository reached 1496/1621 lines and 1501/1807 branches. Chrome 159 compared group-count synchronization against `e10ea9ca1` with the same four stages per owner, one extra slot, fresh event indexes and identical in-memory fixtures. Counts matched. Median/p95 in ms after 20 warmups and 50 alternating samples were 1.35/1.45 → 0.20/0.25 at 300 events and 0.015/0.025 → 0.0075/0.010 at 10. Normalization used shallow copies on both sides. Timings exclude storage and rendering.

### Local tournament stage actions

Frontend `948cc9e88` fixes four failures reproduced on `983f25422`. A reordered event copy returned the wrong stage position, schedules without stored stages returned null, a namespaced slot template lost its date outside the default horizon, and past persisted slots with definitions could no longer be closed. The mapper now projects only the addressed occurrence within its local day. Local actions reuse the same stage and runtime mapping as the list. Reopening respects the runtime status of later tournament stages and skips optional breaks. The reference is Go `event_stage_action.go` for generated status and later-stage rules. The Angular slot query uses local calendar days. There is no equivalent tournament implementation in the template.

All 512 tests in the 26 focused suites passed. Event mapping reached 272/272 lines and 497/497 branches. The events repository reached 1532/1585 lines and 1512/1748 branches.

### Tournament notification recipients

Frontend `fc1422747` fixes an in-memory service regression reproduced on `948cc9e88`. Starting the evening slot sent the parent stage title to a parent-only participant. The mutation now returns the selected stages internally, and the public result retains its previous shape. A retry no longer writes or broadcasts a second time. An empty set of assigned players stays empty. Without any groups, the selected slot uses its own membership. The parent stays the event navigation target. This follows the audience rules in Go `StageChange` delivery. No corresponding product implementation exists in the template.

The 26 focused suites passed 514 tests. The 12 overlapping suites including the editor passed 292 tests with 905/905 lines and 1088/1088 branches in the local events service and 272/272 lines and 497/497 branches in the event mapper.

### Membership writes and owner indices

Frontend `6b65cb7ec` combines the roster and event projection in the same join write.
Look up canonical membership keys directly and restrict legacy ID lookup to the
owner bucket. Leaving still checks owner keys for rooms and orphaned slots.
The existing member repository supplies current-user lookups. A status change
reuses the two roster indices. Structural writes, imports and hydration retain
index repair, including the missing ticket holder index caught by the ticket suite.
The VIP approval test checks that the original invitation and acceptance audit
survive retries, consistent with Go event_join and event_vip_invitation.
The template has no equivalent event or workspace store.

All 574 tests in 29 focused Angular suites passed, including 264/264 lines and
467/467 branches in workspace.db.ts. Nine files passed the targeted type check.
The local Angular estimate is 52,396/60,005 lines and 56,871/66,677 branches.

Chrome 159, `fc1422747` to `6b65cb7ec`, milliseconds per join (median / p95).
The isolated benchmark exercised the repository join and database roster
normalization with identical final rows and indices, 20 warmups and 50 samples.
It excludes rendering, chat, slot generation, projection and persistent I/O.

| Roster | Before | After |
| --- | --- | --- |
| Approve an existing member among 300 owners | 0.20 / 0.22 | 0.03 / 0.04 |
| Add a member alongside 300 owners | 0.20 / 0.23 | 0.20 / 0.22 |
| Add to a single 300-member event | 0.11 / 0.12 | 0.10 / 0.11 |
| Add alongside 10 owners | 0.005 / 0.0075 | 0.005 / 0.005 |

### Calendar and slot membership

Frontend `671d8e11c` limits membership refresh to the changed parent. The
first regression reproduced the loss of an unrelated archived occurrence.
The second reproduced deletion of a tournament chat room during generation
of slots for its own parent. MSC-65/66 (`6fb451830`) and Go event_scheduler_rooms
identify those children as rooms. Both the Angular projection and Go
`bb6adea` now keep rooms out of the list of occurrences. See
[the Go measurements](reference/msc-146-go.md#scheduled-occurrences-and-tournament-rooms).
The template has no equivalent event scheduling code.

Calendar export reuses the preferred records from the user snapshot.
The slot and event projections classify a single roster bucket in one pass,
retaining event participant rules and the slot-specific parent admin rules.
The slot tests check invitations, duplicate identities, pending requests,
numeric fallback counts and the smallest required stage capacity.
All 595 tests in 30 focused suites passed. The common activity mapper covered
148/148 lines and 219/219 branches. Eleven files passed the type check.
The local Angular estimate is 52,357/59,952 lines and 56,888/66,654 branches.

Chrome 159 compared `6b65cb7ec` and `671d8e11c` on identical rosters and
verified matching output before timing. Isolated calculations used fixed
dates, formatting and normalized definitions, 20 warmups and 50 samples.
Values are milliseconds per operation (median / p95).

| Slot operation | Before | After |
| --- | --- | --- |
| Generate with 300 member records | 0.0583 / 0.0667 | 0.0167 / 0.0208 |
| Read an occurrence with 300 members | 0.0417 / 0.0500 | 0.0125 / 0.0167 |
| Generate with 10 member records | 0.004 / 0.005 | 0.004 / 0.004 |

### Explore projections, refund eligibility and stage counts

Frontend `f29cdcada` filters visibility before choosing each Explore copy.
It keeps the existing event order and last-wins activity tie break.
The duplicate-copy test measured 302 membership lookups before and one after.
The 300-card test measured 300 reads of the payer's payment collection before
and one per list after. The set of refundable event IDs lives for one list
calculation and reflects a subsequent full refund. Stage updates check owner
keys and read the selected stage directly, retaining the existing event index.
The template has no equivalent event or payment projection.

All 600 tests in 30 focused suites passed, as did the type check for 11 files.
The local estimate is 52,346/59,927 lines and 56,897/66,619 branches.

Chrome 159 compared `671d8e11c` and `f29cdcada` with matching ordered results
on in-memory data. Each run used 20 warmups and 50 samples. The membership
lookup returned no membership. Times exclude UI, network and persistence.
An intermediate implementation increased the median for distinct events from
0.04 to 0.05 ms. The final version removed per-event payment enumeration.
Values are milliseconds per query (median / p95).

| Input | Before | After |
| --- | --- | --- |
| One event | 0.0004 / 0.0008 | 0.0004 / 0.0006 |
| 300 distinct events | 0.04 / 0.0433 | 0.03 / 0.0333 |
| 300 distinct events and 300 payments | 0.60 / 0.6333 | 0.0333 / 0.0667 |
| 150 events with two copies each | 0.04 / 0.05 | 0.02 / 0.03 |
| 300 copies of a single event | 0.04 / 0.0467 | 0.0067 / 0.0133 |

### Local event repository coverage

Frontend `e79e05927` covers all 1,475 lines and 1,617 branch outcomes in
the event repository. A stored event without topics previously stopped
the entire filtered Explore query with a TypeError. It is now skipped for
that topic. The new tests also cover expired occurrences, partially restored
schedules and invalid group requests. Standings classify former participants
once and label fresh rows in place. The tests retain the previous distinction
between historical match results and advancement in `15ecaee57`. No template
counterpart exists.

The 30 focused suites passed all 615 tests, covering 2,443/2,443 lines,
3,128/3,128 branches, 2,703/2,703 statements and 611/611 functions across
the nine measured files. Eleven files passed the type check. The local
Angular estimate is 52,357/59,927 lines and 56,963/66,578 branches.

Isolated Chrome 159 runs compared `f29cdcada` with `e79e05927` on identical
inputs, checking result equality first. Times are milliseconds per calculation
(median / p95, 20 warmups and 50 samples). The topic timings use the middle
value of three paired runs on valid data. With ten events the individual
median changes ranged from −0.001 to +0.001 ms.

| Operation | Before | After |
| --- | --- | --- |
| Topic page, 300 events | 0.100 / 0.117 | 0.100 / 0.108 |
| Topic page, 10 events | 0.004 / 0.004 | 0.004 / 0.005 |
| Standings, 10 members | 0.004 / 0.007 | 0.003 / 0.005 |
| Standings, 300 members | 0.100 / 0.108 | 0.088 / 0.092 |
| Standings, 300 members including 100 removed | 0.176 / 0.284 | 0.168 / 0.184 |

### Local event resources and group notifications

Frontend `1caf6665d` preserves explicit assignments and provider fallback from
`c7052395a`. The existing owner index now bounds manager lookups. Saving
reads assigned assets by ID and updates group metrics and read receipts
in one stage write. Six regressions reproduced before the fix included a
false success on an empty owner, six detail reads for three lookups, an
implicit manager left on a removed assignment, and three cases where a
room with no accepted members notified a different group. The local rules
now follow Go `resourceMemberOwner` and `cleanupManagers` in
`activities_resources.go`, including contributor succession by timestamp
and user ID. Template has no equivalent event resource workflow.

Headless Chrome 159 compared the same service and repository methods with
`e79e05927` using in-memory fixtures, a warm owner index and stubbed asset
details. Across 50 alternating samples after 20 warmups, the median for
the last of 300 providers fell from 0.317 to 0.033 ms, and a miss from
0.300 to 0.033 ms. Four providers took 0.004 and 0.00033 ms respectively.
The measurement covers manager lookup only.

All 399 tests in 13 focused suites passed. After isolating the receipt
update, 37 tests in four focused suites passed again. The local service,
resource repository and stage runtime repository cover 555/555 lines
and 437/437 branches.

### Event resource HTTP state

Frontend `f6ac06d67` removes the full-scope copy and the unused single-state
request. The editor switched to a scope request in `cd7208e20`, and the popup
stopped reading a cached scope and its separate delay in `c28ad3858`.
Chat and tournament groups still read individual provider records. Go
`ReferencedAssets.Scope` returns the complete stage. Replacing just that
stage prevents a vanished provider from remaining visible after refresh.
The HTTP adapter also rejected an invalid replacement after the fix,
and reuses Base request cancellation. Resource validation now lives in
the builder used by both adapters and the seed importer. Template has no
matching event resource feature.

All 380 tests in 13 focused suites passed. Seven measured files covered
1,248/1,248 lines and 1,318/1,318 branches. HTTP tests verify request
counts, cancellation, rejected writes, quiet saves, refreshed stages and
unchanged neighbouring stages.

### Editor membership and save isolation

Frontend `d2ef4e750` removes the roster query made alongside event details
and the query made for an unsaved draft. The Go event detail mapper and the
local event mapper already supply member counts and accepted IDs. The editor
uses those IDs during its existing capacity calculation, consumes membership
updates and uses scoped counts on save. It keeps the checkout rules from
`87da35280` for waitlists, approvals and existing sessions. Before the fix a
confirmed attendee could still be shown a waiting button, and each disabled
button copied the roster five times. A late save also closed a different
draft and a missing detail response exposed the previous editable event.
Both regressions have focused tests. Template has no event editor.

In headless Chrome 159 the menu item data matched `f6ac06d67` for loaded
rosters. With 300 members and a warm HTTP roster, median construction time
fell from 0.08 ms for the last accepted viewer and 0.09 ms for a waiting
viewer to below 0.001 ms in both cases. This isolates menu data construction
from rendering and network I/O. The comparison used 20 warmups and 50
alternating samples. All 26 focused tests passed. Membership routing covered
132/132 lines and 131/131 branches. Editor coverage remains in progress.

### Event editor recurrence and duration

Frontend `10f648bdf` replaces the MSC-33 editor loop (`9609bd655`) with
the calendar used for generated occurrences (`a2660eb05`). Before the fix a
January 31 monthly slot skipped February and an old daily template exposed
2026 dates in a 2031 event. The editor now requests five dates and one cursor,
preserves the original day when paging, and reuses the definition timeline
while changing event dates. Template has no equivalent event editor or model.

55 focused tests passed. The contract reached 362/362 lines and 525/525
branches. The editor reached 705/872 lines and 548/845 branches. In headless
Chrome 159 the isolated first page calculation for 300 daily slots fell from
0.040 to 0.0014 ms median with matching visible dates. Five slots stayed at
0.0012 ms (20 warm-ups, 50 alternating samples).

### Local dates in slot overrides

The shared MSC-145 slot normalization test failed under America/New_York.
A saved October 13 exception moved to October 12. Fixing normalization alone
still left two failing Angular tests because editing the window parsed the
date a second time. Components `eb473fc` uses the existing local calendar
parser in both places, including validation of leap days.

In America/New_York and Europe/Bratislava, 56 focused Angular and 46 shared
tests passed per zone. The rebuilt Angular snapshot passed 57 MyScoutee
tests (frontend `63a0a06e7`) and 26 Template tests (`ef533c6`). Both consume
the shared package. Template has no separate event editor.

### Publication confirmation ownership

Frontend `11fa7e4e0` binds confirmations to the editor opening, event and
viewer. Three tests reproduced stale publish requests and another reproduced
a late response updating the wrong event. A successful response for the same
viewer still updates the original event, subevents and counters. A new editor
and its dialog stay open. Only the incoming event loads its campaign. The
previous draft triggered a second lookup when its campaign was still missing.
Template has no event editor. All 38 editor tests passed after the fix
(737/876 lines and 592/849 branches).

### Checkout basket rows

Frontend `3f3a22f30` uses the basket's existing row map for menu actions.
Keys are item IDs. The editor passes through the readonly presentation items
and summary rows instead of cloning them and searching the basket again.
Equal fee keys can occur across tickets and add-ons. The static breakdown
lines are tracked by position so that each amount renders without NG0955.

All 67 focused event, checkout, asset and basket tests passed. Basket coverage
reached 85/85 lines and 147/147 branches. Template has no equivalent editor.
In isolated headless Chrome 159 measurements with 300 rows, the median last
item action fell from 0.00086 ms to under 0.0001 ms and a single replacement
from 0.0125 to 0.0075 ms. An intermediate positional lookup caused a slowdown
on first-item removal. The final keyed revision preserved moved rows and
measured 0.010 to 0.0075 ms for alternating removal and reinsertion
(20 warm-ups, 50 alternating samples).

### Event editor and slot exceptions

Frontend `61eb4e73f` covers the event editor and activity contract at
1,242/1,242 lines and 1,327/1,327 branches. All 116 focused tests passed.
A malformed edit source no longer retains the previous editable event.
Create, edit, approval, Mingle, publication, stage preview and save tests
exercise changes of viewer, screen and event while requests are pending.

The MSC-33 slot editor (`9609bd655`) rebuilt all templates on each override
change. The DTO and SlotsInput already normalize them. The editor now indexes
exception positions when selecting dates, preserves the first match for legacy
IDs, and checks for parent reorders before replacement. Unchanged templates
retain their identity. Template has no equivalent. In Chrome 159, with 300
normalized exceptions and empty stage arrays, repeated last-date lookup fell
from 0.0833 ms to below 0.001 ms, and an isolated edit from 0.26 ms to below
0.001 ms. Output matched on both versions. These are warm medians over 50
alternating samples, excluding initial indexing and DOM rendering.

### Checkout presentation and editor state

Frontend `5f8b77ae9` removes the former checkout dialog's unused heading,
subtitle, idle confirmation label and backdrop option. The MSC-38/39 switch
(`644556943`) moved presentation to the event editor. EventCheckout still
supplies the shared popup title, event subtitle and menu items through
EventEditorPopupStore. Busy labels, approval, waitlist, payment and read-only
receipt behavior remain covered. Template has no corresponding event stores.

Two overlapping runs passed 444 and 268 tests. Both stores reached 66/66
lines and 118/118 branches combined. The event template reached 453/453
lines and 582/582 branches. The editor and payment methods stayed fully
covered in the first run. Explore remains in progress.

### Explore participant identity and basket ownership

Frontend `063e73f6a` removes the MSC-7 synthetic member generator from
Explore. A missing roster could turn an unrelated player into a participant,
suppress a real join or replace real attendees when watching. Both data
sources supply viewer status and participation results. Direct joins use
the returned counts. Slot joins update only the viewer's contribution to
the parent. Late watch results use the current keyed SmartList row.
The shared read-only members popup remains the only member view. Obsolete
local member state and unused sorting and animation code were removed.
Checkout confirmation and restoration check the draft owner. Opening a
missing draft by ID performs one detail lookup.

The organizer preview reads at most three existing GameService entries.
The Angular template has no equivalent Explore flow. All 50 focused tests
passed, including five reproduced failures and both slot response formats.
The filter reached 68/68 lines and 77/77 branches. The main Explore popup
remains in progress. Chrome 159 isolated warm medians over 50 alternating
samples with 300 entries and preloaded data were 0.0093 ms to below timer
resolution for the preview and 0.0107 to 0.0053 ms for basket grouping.

### Explore cancellation and parent availability

Frontend `e71617ef7` reuses the basket entry for the shared confirmation.
An accepted booking previously showed the waitlist prompt. Both Go
`EventAction.LeaveResult` and the local membership removal return updated
parent totals. Applying a second decrement after an already-applied
cancellation was incorrect. The HTTP adapter now respects explicit parent
availability even when a slot is full. ActivityStore preserves an explicit
false value so Explore can display reopened places. The template has no
matching event workflow.

All 140 tests across six focused suites passed. TypeScript checked eight
files without errors. The HTTP events service reached 344/344 lines and
999/999 branches. The main Explore popup remains at 546/790 lines and
575/867 branches. The aggregate in TODO is a local estimate.

### Explore card preparation and late results

Frontend `e232ff0ab` checks the current Explore opening and user before
applying filter saves (MSC-92) or opening a delayed service chat (MSC-37).
Five failing scenarios covered profile switches and closing or reopening
Explore. The template has no equivalent. All 310 tests across five suites
passed and TypeScript checked seven files. Explore and its converter
reached 855/855 lines and 972/972 branches.

Chrome 159 compared card preparation against `e71617ef7` with preloaded
profiles and three topics. Across 50 alternating samples for 300 cards,
median time fell from 3.85 to 0.30 ms and p95 from 4.8 to 0.4 ms with
identical output. This excludes DOM and network time. Topic lookup reuses
the first matching tone and only an opened menu needs translated items.

### Stage editing and timeline ranges

Frontend `b77e0b2d0` resolves edits and confirmations through the existing
card indexes. Three tests reproduced incorrect writes after a reorder,
replacement or loss of edit permission. A rendered form test also saves
through the shared popup menu. Both event and slot paths have used duration
and offset since MSC-33. The unused stage date picker, parent date parsing
and duplicate group estimates were removed. The main event date field is
unchanged. The template has no equivalent stage flow.

The timeline previously rebuilt every range per item (MSC-38/39).
Chrome 159 compared 50 alternating samples against `e232ff0ab` with
matching ranges, labels and colours. Median preparation for 300 stages
fell from 0.497 to 0.027 ms, excluding DOM time. All 80 tests across
three suites passed. TypeScript checked five files. The panel and stage
editor covered 479/479 lines and 493/493 branches. V8 marked one column
inside the Angular form accessor registration as uncovered despite the
test resolving that provider.

### Active asset requests and pending counters

MSC-37 (`2b12f1905`) replaced the supply request template with Availability.
The MSC-76/77 pending notification remained in the unused component path.
Frontend `b7274f171` removes the retired code and styles. The active dialog
now publishes the owner and scoped event changes after persistence. Five
tests reproduced missing or repeated counter changes and a late response
changing a different asset. The parent test verifies the filtered list with
the actual Availability action. Role options remain owned by the Go and
local availability mappers. Promotion skips the detail read for a known
requester. The template has no equivalent asset workflow.

All 87 tests across three suites passed and TypeScript checked five files.
Availability covered 447/447 lines and 538/538 branches. The main Asset
popup remains at 382/648 lines and 263/553 branches. The local aggregate
also reflects the removal of the unused request list.

### Asset deletion and takeover acknowledgements

Frontend `9ae22dea7` replaces the temporary optimistic fallback introduced
before the Go lifecycle endpoints were complete. The delete controller
returns an empty success and takeover returns the updated card. Neither a
failed deletion nor a rejected takeover can be treated as confirmation.
The dialog checks the actor and current card before applying a takeover.
A deletion cannot remove a new owner's card or dismiss a newer confirmation.
The local repository already returns null for a denied takeover. The template
has no equivalent flow.

Four tests reproduced the previous behaviour. All 59 focused tests passed,
including retry, stale responses, editor loading and availability actions.
The HTTP adapter covered 248/248 lines and 420/420 branches. The main Asset
popup reached 458/620 lines and 340/525 branches.

### Asset filters, ticket updates and basket totals

Frontend `664eff559` keeps the holder check from the ticket lifecycle in
`9fe5d6b4a` and uses the existing SmartList index for the open ticket.
The ticket array copy had no application reader. Late results for a previous
profile or order no longer change the badge. Owned pages check the current
owner after loading and use AssetDto to isolate menus, bookings and metrics.
The assignment resolver from `335200f8e` supplies the cards for stage totals
in one pass and preserves the chat routes covered by `353a9683b`. The template
has no equivalent asset or ticket popup.

All 62 focused tests passed with 675/675 lines and 497/497 branches across
the popup and store. Headless Chrome 159 ran 50 alternating samples of the
state handler with a prebuilt index and the last of 300 tickets selected.
The p95 per call went from 0.0088 to 0.0004 ms. This excludes rendering,
network latency and index construction.

### Retire whole-catalog replacement

Frontend `1ff12f470` removes the Angular replaceOwnedAssets chain after
`794570847` removed its last application callers. The Go API is unchanged.
The 300-card fixture exercises the live request update and single deletion
paths, checking previous snapshots, unrelated cards and owner counts.
The local ownership index keeps batched request edits in their original
buckets. No template counterpart was found.

All 69 focused tests passed across the common, local and HTTP services
and local repository with 1044/1044 lines and 1140/1140 branches.
Removing covered code reduced both line totals by 41 and both branch
totals by 28. Uncovered counts stayed at 4284 lines and 6110 branches.

### Preserve selected people across sorting and popup replacement

Frontend `516a43015` keeps the Single and Pair limits introduced in
`764e15ead` and uses the existing ActivityInvitePopupStore for input and
lazy loading. The selected people remain available even if a different
page loads first after sorting. SmartList already reloads on query changes,
so the picker no longer forces another reload, copies all pages or indexes
every candidate. Old replies cannot close or change the next popup.
The template has no equivalent picker.

The rendered SmartList requested one page at opening and one after sorting.
All 133 focused tests passed including Dating, Explore and Event Members.
The picker and both related stores covered 288/288 lines and 229/229 branches.

### Ticket holder lookup and scanner restarts

Frontend `096758617` uses WorkspaceUsersService.peekCachedUserById once per
ticket view and retains profile precedence. QR rendering follows the code
and check-in status. The camera generation from `dbccab5c6` now prevents a
late play callback from closing a replacement stream and prevents fallback
permission requests after close. Detection waits for the previous result
before scheduling another frame. The video already emits a readiness event.
No equivalent scanner exists in the template.

All 23 focused tests passed with 230/230 lines and 148/148 branches.
Camera, detector, canvas and validation responses were simulated.
Headless Chrome 159 ran 50 alternating samples of holder lookup with
300 cached users and an existing ID index. The median fell from 0.15 ms to
0.00023 ms and p95 from 0.20 ms to 0.00027 ms. This isolates lookup and
profile copying from rendering and camera work.

### Asset Explore card presentation

Frontend `ebf86a551` follows `96d09ba06`, which switched the Explore
owner accessory to initials. Removed the unused owner image lookup and
GameService dependency on that path. The profile action still uses the
original owner. AssetCardBuilder and AssetDto now handle status and metric
normalization. A single status badge supplies both the label and tone.
The template has no equivalent asset cards.

All 206 focused tests passed. Explore and the converter covered 1057/1057
lines and 1016/1016 branches, including menu, moderation and count cases.

### Community case windows, task assignments and quotations

Frontend `2da49db72` follows the case workflow from MSC-115 and the board index in
`22b6c8171` and `c4e9be1c1`. Reopening the window now discards obsolete details,
counts and errors. A returning member picker updates assignees on the current
task and preserves concurrent title and status edits. Confirmation text uses
the selected task and quotation data. The same account can still switch views.
The template has no equivalent Community case feature.

The focused run passed 66 tests, including rendered SmartList and FormFlow
views, with 608/608 lines and 970/970 branches across the five changed sources.
In headless Chrome 159, preparing names, provider visibility and menu decisions
for 300 members and 300 offers took 0.170 → 0.015 ms median and 0.180 → 0.016 ms
p95 across 50 alternating samples with matching outputs. Ten members took
0.0005 ms median in both versions. The measurement excludes rendering and I/O.

### Community case list and schedule filter

Frontend `c6e559bbd` keeps the SmartList updates introduced in `67424ac4d` and
`c4e9be1c1`. The current filter is read when a task changes. Changing the
filter alone no longer replays a previous task update into the incoming list.
The case menu has offered provider invitations since MSC-115. Recommendations
still originate in chat. Removed the unused case-menu branch and the redundant
card wrapper. No corresponding case list exists in the template.
The 12 targeted tests passed with 108/108 lines and 143/143 branches, including
the rendered case and task lists and the three child views.

### Local Community access and counters

Frontend `b7b88d9cc` uses the existing `communityMembership` lookup from
`dbc50676a` with the original accepted-only check. The seed and group writer
use the same key. Case and task counters use the existing group membership
index, preserve administrator visibility, and reuse the users table on an
unchanged audience and bucket. Missing totals no longer become negative.
The task graph check also uses its own ID map for edits while preserving order.
The template has no corresponding Community cases or access service.

Five targeted suites passed 67 tests with 362/362 lines and 709/709 branches.
Headless Chrome 159 compared the same inputs and results with `c6e559bbd`
over 50 alternating samples. With 300 members and 3,000 membership records,
unchanged case counter writes took 0.16 → 0.06 ms median and 0.18 → 0.07 ms
p95. Scheduled task writes took 0.12 → 0.07 ms median and 0.16 → 0.08 ms p95.
An individual membership check in a 300-member group took 0.015 → 0.00007 ms
median. These are isolated in-memory operations.

### Event checkout promo codes

Frontend `ea3029bdb` passes checkout's canonical map from `f2a56ea66` directly
to its only picker. Checkout already normalizes and deduplicates applied codes.
The existing popup store owns validation state, with no second serialized copy.
Its delayed replies cannot update a closed or replaced editor. The original
lazy form and translated error fallback from MSC-40/41 remain in place.
No matching event checkout exists in the template.

The four focused suites passed 152 tests, including the rendered lazy editor,
server overrides, booking replacement and basket totals. The four sources
reached 1,635/1,635 lines and 1,834/1,834 branches. In headless Chrome 159
preparing ten applied rows from 300 definitions fell from 0.18 to 0.002 ms
median and from 0.20 to 0.004 ms p95. The isolated comparison with `b7b88d9cc`
used 50 alternating samples and checked matching row contents.

### Operator registry reports and local rankings

Frontend `cba4bef3b` keeps MSC-146 settlement paging in the existing builder
and removes the obsolete service decoders left from MSC-139. Repeated page
cursors now stop even on nonempty responses. The local service rejects invalid
expiry dates and restores the saved exchange rate URL after reloading the seed.
The existing deployment store clones records on read and write, so intermediate
status and audit updates use the record already read. The template and shared
base have no equivalent product ranking or client token service.

Four focused suites passed 87 tests with 923/923 lines and 1,206/1,206
branches. Headless Chrome 159 compared the same seeded rows with `ea3029bdb`
in 50 alternating samples. For 300 ledger entries, median ranking page time
fell from 0.325 to 0.013 ms and deployment page time from 0.325 to 0.038 ms
with identical page data.

### Operator dialogs and registration changes

Frontend `c6fb27d9b` follows the administrator manual and the existing
one-button registration test. The Angular panel selects the registry and
registers directly. The unused inspection, confirmation, retry and availability
write paths have no UI callers. Their removal leaves the backend API intact.
The local and HTTP adapters still support registration, replacement,
disconnection and community reads. The template has no equivalent registry UI.

The store now checks the request generation before applying a partial switch
to the leaderboard. Closing the claim screen suppresses late code dialogs.
The exchange rate URL survives removal of a payment provider. Report buttons
ignore a second click while a retry is running. Two focused runs passed 131
and 24 tests covering 1,678/1,678 lines and 1,929/1,929 branches, including
rendered SmartList rows for deployments, revenue reports and settlements.

The availability benchmark exercised the removed write path. Retesting with
the live grouping code action in headless Chrome 159 on 300 ledger entries
gave 1.44 to 0.84 ms median and 1.90 to 0.88 ms p95 against `ea3029bdb`.
The 50 alternating samples include the repository copies with synthetic
persistence and exclude disk, network and rendering.

### Work campaign references and counters

Frontend `bac1f21a9` keeps the MSC-115 versioned records and the counter token. An older response can no longer restore a campaign in the wrong status or replace a newer edit. Closing the picker before its lazy component loads skips the detail request. Closing or switching profiles clears the pending row change. No matching store exists in the template. The store, local service and Work Home suites passed 53 tests, including three regressions reproduced before the change. The store covered 144/144 lines and 175/175 branches.

### Campaign picker and history

Frontend `435038608` links the initial filters to the current session. A mounted MSC-115 dialog previously retained the owner's drafts when switching to a published campaign picker. Rendered SmartList tests exercise the MSC-146 keyed updates and verify that selecting, saving and removing a row do not reload the page. Other tests cover the editor, attachments, organizer and history retry. The template has no campaign dialog. The focused run passed 51 tests with 178/178 lines and 239/239 branches across the three dialogs and converter.

### Policy editor and checkout

Frontend `f1b6eeaf0` preserves immediate policy saves and deletes from MSC-33. The previous working list emitted the value again on close, even in a read-only preview. The editor now uses one list, validates the selected row against the existing SingleRow menu context and drops pending actions on close or replacement. The unused FormFlow update methods introduced in MSC-37 and MSC-38/39 had no callers. There is no corresponding input, converter or popup store in the template. Five failures reproduced before the change. The policy, pricing and checkout suites passed 59 tests with 231/231 lines and 204/204 branches across four files.

Headless Chrome 159 compared the actual last-row delete methods before and after the change with identical emitted values and prepared rows. Across 50 alternating samples for 300 policies, median time fell from 0.014 to 0.003 ms and p95 from 0.016 to 0.003 ms. This isolates data handling and excludes rendering.

### Chat headers and moderation history

Frontend `913b7313f` fixes five reproduced races in profile counters, live chat headers, room changes, moderation and recommendations. The MSC-71 support action now uses the existing MSC-146 AdminWorkspaceStore index for the report count and selection. It preserves review-queue precedence and fallback to blocked users. The MSC-98 contact details request still follows a changed header. Removed a test-only reply formatter and reused attachment labels. The template has no equivalent chat popup. The focused run passed 168 tests. Chat coverage is still in progress.

With 300 dashboard rows, 50 alternating samples in Headless Chrome 159 measured a median of 0.000800 ms before and 0.000067 ms after for a repeated support count lookup. Both implementations returned identical counts for every ID. This measurement excludes initial index preparation, rendering and network time.

### Chat resource controls

Frontend `9540df643` extends the existing activity resource builder after
`f6ac06d67`. Opening the three controls reads one stage snapshot instead of
13. The existing card index resolves legacy source IDs. Persisted summaries
keep their separate capacity rules. Live updates still replace counts.
The template has no equivalent builder or popup.

All 212 focused tests passed. The builder reached 268/268 lines and 417/417
branches. In an isolated headless Chrome 159 comparison with `913b7313f`,
50 alternating samples returned identical metrics. Median preparation time
fell from 0.050 to 0.007 ms with 12 cards and from 0.84 to 0.06 ms with 300
(p95 0.90 to 0.10 ms at 300). The measurement includes cloning a simulated
HTTP snapshot and calculating control data. It excludes rendering and network time.

### Service chat and share results after a profile change

Frontend `239ba472d` keeps the event and asset owner checks from MSC-98 and
the existing group support flow. Five cases reproduced stale headers,
lost popup depth, an obsolete error or a send attempted after switching
profiles. The header now follows the same update path as the initial load
and polling. The share picker checks its session before consuming results.
All 172 focused chat tests passed. The template has no event chat popup.

### Chat image retries

Frontend `e07393712` keeps the shared Resend menu from the base converter
and the image upload flow from `592d15506`. The workspace chat now retains
the uploaded URL in the pending row for retries. If the upload failed,
Resend converts the existing preview back to a file and uploads it before
sending. The existing message index stays valid when only the URL or
timeout state changes. The template uses the base chat without this
workspace image preview flow.

All 180 focused tests passed, including profile changes during upload,
late success and failure after a retry, and retries after a missed
acknowledgement. The uploader and socket were simulated.

### One pending operation per chat message

Frontend `687ad73f0` consolidates six update handlers from the workspace
popup carried over in MSC-139. The existing timer identifies the latest
operation for each message, replacing two independent sequence maps.
Four failing cases reproduced a late edit, deletion, reaction or pin
clearing a newer operation. All 187 focused tests passed. The template's
base chat uses a separate generation check, without these sequence maps.

For the reaction change, headless Chrome 159 ran the original and updated
methods alternately with no matching user and with the user first or last.
The resulting reactions matched apart from timestamps. Median calculation
time at 300 reactions fell from 0.058 to 0.006 ms (p95 0.062 to 0.008).
At 10 reactions it fell from 0.002 to 0.0003 ms. This isolates reaction
preparation, with rendering and network calls stubbed.

### Chat menu and case recommendations

Frontend `f60168ed0` keeps the recommendation permission check in the
community case store. The previous menu in `a05acf1eb` could dispatch the
old recommendation after the case context changed. The menu now carries
the original attachment and case ID. The popup checks both the active chat
and the current case before dispatch and shares report target resolution
between the menu and the action. The template has no equivalent case
chat menu. All 194 focused chat tests passed.

### Pinned messages in live threads

Frontend `7510b0e61` extends the offset index introduced in `55ad2a134`.
The header reads a flag from that index and only pinned rows participate
in pin ordering. All 195 tests passed, with 102/102 lines and 108/108
branches in message identity. One test makes any rescan of an unrelated
row fail after prepending. There is no equivalent template thread index.

A headless Chrome 159 comparison with `f60168ed0` used 300 messages with
three pins. Median index construction plus header preparation changed
from 0.018 to 0.015 ms. Pin ordering on a prepared index changed from
0.0013 to 0.0007 ms. The isolated benchmark excludes rendering and Angular
signal caching.

### Latest chat preview and unread updates

Frontend `42f81835b` keeps the preview aligned with the newest-first
thread from `55ad2a134` and the latest-message rule in the base chat
repository. A late delivery previously emitted an older preview along
with the correct unread delta. Late messages, edits and confirmations
now leave the current preview in place while the existing receipt path
updates the parent counter. The separate template chat does not use this
popup. All 200 focused chat tests passed.

### Chat media and shared event navigation

Frontend `552789083` checks both the profile and the chat owner for pending
actions in the workspace popup. Three tests reproduced late voice, token
and event actions while the same owner remained in the header. The
existing voice recorder generation check still handles cancellation. Images
and audio share one FileReader implementation. All 209 focused tests
passed, including browser reader success and failure and opening the Met
picker. The template has no equivalent event chat popup.

### Participant lists and editor permissions

Frontend `8174cc55a` passes only the fields read by the MSC-139 event
menu converter. Opening the group chat event and member list previously
read and copied four membership arrays twice. The regression test now
counts zero reads. The title uses ActivityUtils as in tournament groups
and asset availability. Members already navigate directly, so the
unreachable member permission branch in the asset request was removed.
The template has no corresponding chat navigation.

All 255 focused tests passed. In Chrome 159 the original and updated
permission methods returned the same results for five status and role
combinations. With 300 entries per list, the median time per 10,000 checks
went from 2.0 to 0.3 ms across 30 alternating samples per version.
This small calculation excludes navigation and rendering.

### Chat scroll ownership and closed template

Frontend `dcb32134b` shares one scroll scheduler for replies and the end
of the thread. A queued scroll from a previous room used to move the new
conversation. The callback now checks the loaded session. A closed chat
test mounts the original Angular template and covers its generated view
queries. Normalized messages already have IDs before live updates, so
the redundant empty ID branches and second queued reaction lookup were
removed. All 216 focused tests passed. No matching template popup exists.

### Chat polls and legacy message actions

Frontend `9c87875bc` replaces the per-message choice dictionary from `150a33d29` with a single dialog choice. Cancel now restores the actual vote. Submit reads the current poll from the existing message index and keeps intervening votes and attachments. A removed row accepts neither a vote nor a reaction. Both regression tests failed before the fix. The poll cases now use the same Angular fixture as the thread tests. No equivalent event chat popup exists in the template.

The five focused chat suites passed all 227 tests, including a removed option, recorder fallback and preserving the scroll position during resync. The popup reached 2,183/2,184 lines and 2,154/2,168 branches.

### Message confirmation and chat header updates

Frontend `2519dfb1d` extends the existing chat index from `55ad2a134`. One pending send with the same client key and stable ordering can reuse the index without sorting or reading the other messages. The immutable array copy remains. Pins, collisions, concurrent sends and reordering retain the existing reconciliation path. The session teardown also discards queued reactions. The metric patch checks the active identity before the synchronous update in both the hosted and store paths. The template has no equivalent popup or message index.

All 233 focused tests passed. The popup and index reached 2,309/2,309 lines and 2,292/2,292 branches. In isolated headless Chrome 159, median confirmation plus the next indexed lookup over 25 alternating measured batches per version took 0.095 → 0.00175 ms at 300 messages and 0.9025 → 0.005 ms at 3,000. The baseline was `6cc13380b`. This excludes HTTP, UI rendering and WebView.

### Workspace notification targets

Frontend `e5d78035d` covers the current notification actions including the chat request routing from `a05acf1eb`. Three regression cases reproduced stale chat, rating and invitation actions across a profile change. The profile is captured after the intentional workspace selection and checked again before acting on delayed results. Invitations retain the existing read policy. No matching workspace action owner exists in the template.

Both focused suites passed all 38 tests. Workspace notification actions reached 102/102 lines and 94/94 branches.

### Group moderation updates

Frontend `ebcaca59e` keeps the SmartList key path from `67424ac4d` and propagates only the group ID accepted by the moderation store. The existing per-group record is now a Map held by a signal. A mounted membership list listens until destruction. Explore has no hosting rows. Category counters were only requested in a branch excluded by the Explore bucket. Removed that branch and its unused store methods after checking the separate popup instances in the side menu. Bucket totals, member attention and moderation badges remain independently tested. No matching group or moderation store exists in the template.

All 72 focused tests passed with 372/372 lines and 488/488 branches across the popup and three stores. With 300 snapshots, isolated Chrome 159 measured 300 → 1 keyed lookup per update and 0.0126 → 0.00005 ms median in 25 batches of 2,000 updates compared with `e5d78035d`. The benchmark covers store updates and key dispatch, excluding rendering. The real SmartList test separately verifies the updated counter and disposal.

### Photo feed paging and receipt ownership

Frontend `3b206cde7` keeps the public page contract from `150a33d29`. Regression tests reproduced duplicate receipt submissions after a slow first page, a stale page on profile change, idle writes delayed by the previous profile and a late gallery save entering a reopened feed. The existing per-user, per-route outbox coordinates the opening batch and five-second flush. Pending and acknowledged IDs replace retained full posts. Filtering checks the returned items directly and retains the cursor safeguards. No corresponding feed or queue exists in the template.

18 focused tests passed with 153/153 lines and 107/107 branches on the store and outbox. Isolated headless Chrome 159 measured 0.0040 → 0.00033 ms at 300 prior views and 0.0417 → 0.00033 ms at 3,000, alternating 25 timed batches of 300 ten-item cursor pages against `ebcaca59e`. This measures local filtering with a stubbed page response, excluding rendering.

### Feed actions and followed organizers

Frontend `2cd5691fa` moves the existing Event Explore ID set to FollowingStore for use by Feed, Activities and Explore. The set follows profile changes and no additional menu cache is needed. Two failing tests showed that a confirmation could delete through the next profile and a late response could change the replacement list. The action now checks ownership on both sides of the request. The template has no equivalent feature.

The six related suites passed 255 tests. A follow-up run passed all 13 feed popup and following tests at 125/125 lines and 112/112 branches, including the real nested event picker.

### Service discovery, case providers and staff selection

Frontend `3dfbc4fe7` preserves the Community base profile established by
`dbc50676a` and the existing SmartList selection updates. The picker passes
the provider IDs on first open. Pending imports, pages and saves belong to
their originating session or editor. Discovery remains independent of case
filters. Only locally submitted ratings override card data until account
change, so a late provider page cannot overwrite them. The editor and picker
resolve IDs in selection order against the same accepted staff index, built
once per roster response. There is no equivalent service editor in the template.

30 focused tests passed, including six regression cases reproduced before
their fixes. Popup, editor, store and converter covered 186/186 lines and
295/295 branches.

### Mingle configuration

Frontend `ed038cd17` follows the MSC-92 draft rules and the editor's
published-event round minimum. Two failing tests reproduced a stale save
in read-only mode and a displayed value of 21 when the draft was capped
at 20. Inputs now use the displayed field definition directly, and validation
uses the same four bounds. The template has no Mingle configuration screen.
22 focused tests passed, including the parent panel. All 65 lines and
54 branches of the popup were covered.

### Subevent calendars and stage updates

Frontend `90036b015` follows the Go stage action and the local events
repository. Generated slots persist their own current stage. Updating one
must not replace the parent activity's stage with the result of combining
all loaded slots. Flat events forward the updated section's stage directly.
The MSC-35 and MSC-72 request paths supply actual slot times and no parent
recurrence templates. Removed unused recurrence lookups, styles and unused
converter adapters. The template has no equivalent feature.

Calendar colours use the daily card badge rules without building the rest
of the card. Preloaded months can outlive the active row index, so each
slot resolves its calendar position on conversion. If the ordinal does
not match the ID, only that slot's items are checked. Flat previews reuse
the existing owner and item positions. When combining several slots the
previous last-occurrence rule remains in effect.

128 focused tests passed, covering 861/861 lines and 1,016/1,016 branches.
In isolated headless Chrome 159, 300 slots of 12 stages had matching order
and colours before and after. Medians over 30 samples of eight iterations
were 0.863 → 0.100 ms for conversion and sorting and 0.850 → 0.025 ms
for badge lookup, excluding DOM and network time.

### Local invitation selection

Frontend `92050d31f` uses the existing local rate projection (MSC-146)
once for individual meetings, including both social and regular records.
Like Go SingleMeetings and metPage it resolves the latest meeting per
person before paging, with higher affinity winning ties. The old two
500-record limits no longer drop older eligible meetings. Only visible
profiles are mapped to DTOs. Parent invitations exclude self and selected
members from the second list. Matching child metadata takes one pass over
the records instead of one search per invitation. No template counterpart.

85 focused tests passed, including contacts, payments and campaigns.
The two repositories covered 373/373 lines and 517/517 branches. In an
isolated Chrome 159 run with 300 selected IDs in reverse order and 16
visible profiles, page construction fell from 0.267 to 0.027 ms
(median of 30 samples of 15 iterations with identical in-memory fixtures,
a shallow profile mapper and matching page output).

### Member and rating card conversions

Frontend `cba6741e6` preserves the invitation and approval states from `3ca823437`, `794570847` and `644556943`. Accepted roles needed two identical translations per card. The converter now uses one role definition and one translation. Rating cards reuse the existing first-image helper and retain their page index. Removed unused converter aliases and the unused list wrapper. No corresponding product converters exist in the template.

The four focused suites passed 124 tests. The three converters covered 135/135 lines and 277/277 branches.

### Community announcement updates and ballot deadlines

Frontend `fd6dda3c7` keeps the Home editor route from `dc7d33d28`. Reproduced late reference, save and group-switch races, stale validation text and an expired ballot still reaching confirmation. The existing editor generation now invalidates previous requests. The click checks the current time. No equivalent announcement editor, shared document block or local repository exists in the template.

The MSC-139 local repository already has a seeded membership index by owner. Vote counter writes use that index, preserve other communities and clamp missing counters at zero. Page conversion reads counters once and aggregates final ballots in one pass. Chrome 159 headless, isolated write with ten relevant members, median of 121 batches of 50 calls, dropped from 0.012 to 0.004 ms at 300 membership records and 0.064 to 0.004 ms at 3,000. The 57 focused tests covered 356/356 lines and 574/574 branches across eight files, including request counts and cancellation.

### Workspace chat headers, list rows and notification targets

Frontend `b438cfc0e` retains SmartList owner keys from `c4e9be1c1` and uses the contact menu already built by Base `e493db7`. Support badge text and channel styles are resolved once per row. The popup header still counts all unique IDs and preserves their order for the revision. It now formats at most four distinct thumbnails and omits hidden metadata reads. No matching workspace converters exist in the template.

In Chrome 159 headless with 300 members and identical output, median header conversion across 121 batches of 100 calls fell from 0.027 to 0.013 ms with avatars and from 0.026 to 0.012 ms without. All 65 focused tests passed, including notification destinations and unread badges, covering 171/171 lines and 370/370 branches.

### Asset categories and availability

Frontend `4eb577fab` uses the category groups already supplied by workspace constants. Explore previously flattened and reclassified them for each menu. With identical output the 26-category menu took 0.002 ms instead of 0.018 ms in headless Chrome 159 (median of 121 batches of 100). Removed the obsolete visibility helper after `53c17e5fa`, the unused row list wrapper and duplicate badge tone logic.

Two regression tests reproduced the open day list surviving an asset switch and the day view inheriting an unrelated owner's header. The store now checks both IDs. Same-asset updates still reach both counters. No counterpart exists in the template. Five focused suites passed 270 tests and covered 1,110/1,110 lines and 1,076/1,076 branches across the four files.

### Tournament groups and stage transitions

Frontend `c5b03f3cc` reproduces creating a second group with the same name. The existing merge now uses the previous stage's group index from `4198ab011` to identify a new ID, removing a separate stage and group search. It preserves the late-response guards from `540d35d98`. The FormFlow child normalizes capacity once and binds its model to the parent. Removed a redundant input and context menu wrapper.

The four focused suites passed 55 tests, covering 775/775 lines and 832/832 branches across five files. Tests include the rendered form, stage transitions, signed pending counters and popup loading. These features have no counterpart in the template.

### Operator leaderboard identity and formatting

Frontend `7bec76806` retains the MSC-46 registration changes across pages and the visible SmartList updates from `67424ac4d`. Reproduced late results after cancellation or identity changes. Both list and deployment responses now use the existing Base session identity and list revision. The unused summary signal and duplicate session key logic were removed. The template does not ship this product leaderboard.

The operator registration, menu, list and row suites passed 34 tests. The four measured files covered 221/221 lines and 295/295 branches. In Chrome 159 headless, converter output for an eight-row page in German was identical. Reusing the active locale's number formats reduced the median from 0.14 to 0.02 ms per page across 41 batches of ten.

### Activities page ownership

Frontend `f45dffd82` preserves the organizer filter from `d9a96e365` and the slot recipient rules from `fc1422747`. Both event transports already normalize excluded IDs. The HTTP adapter copies topics and the local adapter now copies them while resolving baskets, avoiding another pass through the page. Chat pages keep their counters and cursor directly from EventChatsService. No equivalent Activities or Explore service exists in the template. The focused run passed 268 tests with 928/928 lines and 1,127/1,127 branches across Activities and local events.

### Help revision identity

Frontend `e4694ea66` follows the explicit document kind rule in `a2031d927`. A failing activation test showed that an untyped legacy row became Help and could replace the deleted revision. Local activation and deletion now update the active IDs and flags without converting every document and section. Version fallback compares metadata in the same kind, language and context. The combined editor read from `362708774` is unchanged. The template has no workspace Help editor. The 27 focused tests cover all 143 lines and 147 branches across the workspace services and repository.

### Live Mingle tables

Frontend `97d55439a` and `a2aaf9474` preserve the live member view and priority rules from `150a33d29` and `a05acf1eb`. Reads share the store sequence, so failed links keep the last assignment, newer actions supersede old reads and only valid destinations acknowledge attention. Local assignment uses existing accepted-participant and per-user rating indexes. The planner follows the Go EventGeneratorByMingle cost ordering. A headless Chrome 159 comparison matched 600 deterministic inputs, including seeded shuffles, balance, history and blocks. For 300 participants and six seats the isolated median over 31 runs fell from 1.5 to 0.9 ms. No template counterpart. Two focused runs passed 11 and 31 tests, covering 330/330 lines and 362/362 branches.

### Chat share retries

Frontend `6cd0a0067` covers the event and asset picker from `150a33d29`. Two regression tests reproduced duplicate reads on retry and retained loading state on close. A save now tracks acknowledgements in the existing removal plan and reconciles the shared selection once at completion, including partial failures. The chat still sends updates in order and guards the active account and room. No matching template share picker. All 209 store and thread tests passed with 110/110 lines and 115/115 branches in ChatShareStore.

### Workspace HTTP requests and provider calendar

Frontend `d1f234a3f` exercises the HTTP adapter registry and Angular testing backend. Case, task, provider, appointment, campaign, feed and invitation requests check paths, parameters, versions and outstanding calls. The provider calendar test uses the real popup and SmartList, including cancellation by identity and task navigation. No matching template screens. Two focused runs passed 15 and 21 tests with 148/148 lines and 183/183 branches across 13 files.

### Bootstrap, route guards and lazy modules

Frontend `a18b1c836` exercises main, backend registration, offline protected routes, demo and role redirects, guide and FormFlow providers, every registered popup import, lazy pages and overlay failures. Entry, Asset and Activity NgModule wrappers had no imports after the standalone integration in `150a33d29`. The unused filter guard from MSC-37 was removed while keeping AssetFilterType. No equivalent product modules in template. All 92 tests passed across six focused suites with 281/281 lines and 124/124 branches in ten files.

### Profile ranking and demo memberships

Frontend `b0f00373b` keeps the top one or eight candidates during ranking and reuses the owner available from the seed index or visibility filter. The member editor and Explore changes in `b169e2d36` and `063e73f6a` left four unused builder methods. The template has no equivalent. All 101 focused tests passed with 951/951 lines and 958/958 branches across the four files. In isolated headless Chrome 159, 602 canonical comparisons matched the previous ranking. Median time for eight of 300 profiles was 0.036 ms versus 0.064 ms over seven batches of 300 calls.

### Chat voice clips and attachments

Frontend `9ab6f717e` keeps URL and key validation in the sole caller of the clip repository and normalizes recording metadata on persistence and legacy reads. Both media adapters still use the shared registry and the original storage key. No equivalent product attachment service exists in the template. Seven focused tests covered uploads, playback, missing recordings, storage failures and document downloads with 74/74 lines and 98/98 branches.

### Case appointments and route lifecycle

Frontend `80e704046` removes only the unused appointment picker store and its injection. The MSC-115 history (`96ea22af1`) and later revisions through `150a33d29` show no caller in a screen. Booking APIs, the provider calendar, cancellation and the shared slot picker remain intact. All 93 focused cases passed including the HTTP contracts, local bookings and calendar tests. The cases store covered 260/260 lines and 345/345 branches.

Frontend `d36228a5e` uses the Help Center's active terms signal directly. Both admin workers already use explicit teardown, and neither uses an abort signal. The scheduler now returns the interval cleanup directly. Checked the MSC-28 and MSC-32 histories and the template, which has no matching services. All 22 focused tests passed with 33/33 lines and 32/32 branches including the ticket cache.

### External invitations, menus and calendar

Frontend `980998027` fixes duplicate link creation on a repeated retry. The failing regression reproduced three calls instead of two including the first failed call. After the fix, seven tests covered 45/45 lines and 55/55 branches across the popup, partner service and HTTP adapter. Checked the MSC-126/127 popup history and found no equivalent template flow.

Frontend `f4cb55408` covers activity menu selection, photo event fields, asset policy choices and revenue formatting with nine tests across seven files (56/56 lines and 70/70 branches). Frontend `2471ce2b9` covers calendar export and notification updates with 15 tests across three files (65/65 lines and 61/61 branches).

### Group attention counters

Frontend `23dee1c6b` uses the same communityMemberId key as the MSC-139 membership repository, seed and group writer. It updates only the recipients in the incoming notifications and copies the membership dictionary once on the first actual change. The previous loop visited every membership and built JSON keys. The template has no group membership counters. All 51 tests passed, including repeated reads and multiple updates for one account. The role service and both repositories cover every line and branch. The group-type helper reaches full coverage in combination with the existing tests. Headless Chrome 159 median per update in seven batches of 200 calls was 0.024 to 0.0005 ms with 300 memberships and 0.959 to 0.405 ms with 3,000, including the immutable copy.

### Event chat invitation batches

Frontend `b26a3571e` builds on the MSC-150 invitation IDs. It resolves pending requests during the existing membership pass and skips the dictionary copy for unchanged requests. Closing removed invitations still checks prior requests because removed users no longer appear in the membership index. In headless Chrome 159, resolving 300 pending invitations as accepted took 0.192 ms versus 0.987 ms (median of seven batches of 60). The local candidate service uses the existing Base route delay helper. All 197 tests passed including all three landing slide sets, capacity and waitlist checks, with 64/64 lines and 109/109 branches across five files. No equivalent product flow exists in the template.

### Work campaign history and Community services

Frontend `496ab3ef3` looks up the current user's ratings with `idsByRelevantUserId`. Campaign history uses the same room ID as the chat writer and the Base thread key instead of visiting the entire chat table. It also keeps missing or stale menu counters nonnegative and handles an absent owner. The rating projection aggregates across campaigns, so history uses individual rating evidence. The 66 focused tests covered 421/421 lines and 539/539 branches. In headless Chrome 159, ten matching campaigns among 3,000 ratings and 3,000 conversations took 0.014 ms versus 0.109 ms (median of seven batches of 200 calls).

Frontend `a0e3913ed` filters service listings before cloning the requested page. It uses the existing user index for provider ratings and the Base route timing helper for local service calls. The ten focused tests covered 107/107 lines and 202/202 branches, including distance, languages, duplicate slots, revisions and personal versus campaign ratings. Isolated headless Chrome 159 returned the same first ten results out of 300 offers in 0.036 ms versus 0.602 ms (median of seven batches of 80, with in-memory profiles and no simulated delay). Checked the MSC-115, MSC-137 and MSC-139 histories. The template does not implement these product features.

### Angular coverage verification on 2026-12-31

Frontend `a507567eb` exercises the current event lookup, following signal and Asset editor save action through the popup header. At this revision Vitest passed 5,860 tests in 391 files. Sonar found 216 additional lines outside that report.

- Five lines belonged to `src/test-browser.ts`. It is registered in Angular's `setupFiles`, included in the test TypeScript project and excluded by the application compiler. Sonar now classifies that file as a test, following the Base frontend configuration. The Template has no corresponding setup file.
- The other 211 lines belonged to the production service worker. Frontend `e7712c58b` runs the existing Node worker suites after Angular and supplies their own LCOV report. All four suites execute the production script with its real file URL. The Template already had this reporting step. Its MSC-145 change `9fd2fc1f` also removed a redundant notification target fallback. The parser supplies `/game` for both text and JSON messages without a target. Both products retain their own cache prefix and precache assets. The product worker passed 72 tests (484/484 lines, 219/219 branches) and the Template worker passed 58 (483/483 lines, 218/218 branches).

Frontend `40915f1dd` addresses the first scan's findings. The moderation queue uses the shared code-unit comparator to match the paging cursor. The existing index groups IDs by workspace and status without concatenating a key per item. The event seed selects the last record tied for most accepted members without creating an intermediate array for each event. The Mingle donor selection starts with the first table. The feedback test checks the method, relative URL and payload. The two interface switches use the same scoped Sass rule. Compiled selectors, media conditions and declarations matched for all 265 side menu and 102 game filter declarations. The Template has no equivalent implementations of these features.

In headless Chrome 159, the initial comparator-only change increased moderation index construction from 0.0382 to 0.0450 ms for 300 records. Comparing `e7712c58b` with `40915f1dd` after grouping the index by workspace, the median fell from 0.0390 to 0.0320 ms. Selecting 100 events from 300 seed records took 0.0064 ms versus 0.0070 ms. Both comparisons used nine alternating batches of 500 calls after three warmups. The ordered IDs matched exactly.

Run `npm run test:coverage` from `frontend/angular`, then `../myscoutee-sonarqube/run.sh . scan frontend` from the application root with the local Sonar server running. The final run with the shared consent prompt passed 5,939 tests. The Sonar test execution XML contains the 5,867 Vitest tests. The 72 Node tests contribute a separate LCOV input. HTTP end-to-end, browser end-to-end and WebView checks are outside these totals.

| Report | Tests passed | Lines | Branches |
| --- | ---: | ---: | ---: |
| Angular Vitest | 5,867 | 58,180/58,180 | 64,868/64,868 |
| Node service worker | 72 | 484/484 | 219/219 |
| Local total | 5,939 | 58,664/58,664 | 65,087/65,087 |

Vitest also reports 99.93% statements and 99.86% functions for Angular. The requested line and branch measures are both 100%.

Sonar counted 65,331 lines and 65,087 branch outcomes with zero uncovered in either category. Its executable line count differs from the native reports. The quality gate passed with zero new issues. The [final results](reference/completed-tasks.md#frontend-coverage) include Components, Base frontend and Template frontend from the same day.
