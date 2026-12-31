# Completed development tasks

## MSC-153

**153.03 · Work Home filters** The Home Filters button opens the shared
popup with Opportunity type and Category. Apply saves both choices for
the current profile and refreshes the campaign list. Cancel leaves it
unchanged. Ratings and Chats keep their labels and counters.

Checked the mobile and desktop layouts in headless Chrome with sample
campaigns. The Template has no equivalent Work Home.

**153.04 · Dating Home filters** In Advanced mode, Game type is the first
panel in Filters. Game settings keeps the weekly switches. The frontend
registers a FormFlow control for Single, Pair and Friends. Choose loads
the existing Met picker on demand. Selected names open profiles.

With Friends on, Single can narrow suggestions to one mutual friend.
Pair can match one chosen friend with eligible friends or check a specific
pair. With no selection, both modes use the full eligible network.
Go and the local store filter before ranking and paging.

Checked the control and card queries in focused Angular and Go tests.
Verified the popup in headless Chrome with sample profiles at 320, 375,
393 and 1320 pixels. The Template has no equivalent Dating Home.

**153.05 · Rate** Each rating tab now includes social and regular cards
in one count and one ordered list. Go and the local store apply the same
filter before paging. The separate Social switch is gone. Lite and Work
keep their previous scope. Cards with a shared contact retain the profile
button. Checked mixed pages, offline reads and counters in focused tests
and checked all six tabs in list and fullscreen views in Chrome with
sample data at 393 and 1320 pixels. Each tab requested one page.
Switching to fullscreen and back did not request another page.

**153.06 · Only followed** Event filters groups the switch, organizer
selection and Choose button in one panel. Each selected name opens a
profile. Choose changes the selection and the filter checkmark saves it.
The all-organizers row opens the existing list for managing follows.

Explore loads saved selections before its first page. Opening the filter
uses the loaded values. Both Go and the local store filter before paging.
Checked the panel with sample data in Chrome at 320, 393 and 1320 pixels.

**153.07 · Community Home** Riverside and Park Court are regular community
groups. Both show announcements and votes on Home. The MyScoutee Community
base group shows service offers.

Removed the separate Voting list and its header button. Vote, Results and
the vote counts remain on each voting card. Opening an announcement from
a notification now shows its details directly over Home. In headless Chrome
on mobile and desktop, closing the details returned to the same list
without another list request.

**153.09 · Product entry points** The installer creates
`/etc/myscoutee/nginx/landing.json` with Dating as the sole initial product
and preserves edits on upgrade. Development offers all three products and
defaults to Dating. The shared Android, Huawei and iOS clients add the
installed application ID to the User-Agent. Nginx selects the matching
entry or the default for unknown and older clients. Editing the mapping
updates the existing configuration response without a rebuild.

The selected product follows sign-in and session restoration. The Angular
local adapter and Go filter groups before pagination. The first page and
sync response include the selector and membership totals. The account,
membership checks and Lite / Advanced setting remain independent of
product presentation. Unfiltered API consumers keep their original response.

An isolated nginx check covered exact app IDs, browser fallback and changing
Work to Community at runtime. Offline Go checks are recorded in
[the coverage report](msc-146-go.md). Angular tests covered sign-in, product
links, scoped counts, pagination and stale responses. Native device testing
remains part of release verification.

The workspace menu previously sorted all IDs once per ordinary group.
With 300 groups, headless Chrome 159 measured the following time in ms for
menu data only. The same inputs gave identical menu items. The comparison
uses 60 timed samples after 20 warmups and excludes DOM rendering.

| Operation | Before median | After median | Before p95 | After p95 |
| --- | ---: | ---: | ---: | ---: |
| Select another group | 6.90 | 0.05 | 7.50 | 0.10 |
| Replace the group list | 7.10 | 0.10 | 7.45 | 0.15 |

**153.10.01–03 · Group editor** New groups use the signed-in product and
existing groups retain their type. The Group settings panel sits above the
image. Desktop uses three columns. On mobile, Visibility and Category
share a row above the full-width Open Group / Blind Group switch. The
shared menu aligns the eye and text at the start and the switch at the end.
Both states were checked in English, German, Hungarian and Spanish at
320, 375, 393 and 1320 CSS pixels in headless Chrome.

In the shared inline menu, the Frequency pill now keeps its icon and
label together at the start and its arrow at the end. The previous
alignment rule covered only switches. Angular and React menu tests,
the case editor and Template showcase tests passed with the updated
packages. The frontend-sync service was already stopped and stayed stopped.

**153.10.04 · Event editor** Visibility sits above the gallery. Open Event
and Blind Event still control whether attendees see each other before the
event. Publish and Unpublish use the popup header's compact mobile mode
and retain their labels on desktop.

**153.10.05 · Asset editor** The Settings step above the image uses the
default FormFlow layout. Visibility precedes Category on mobile. Desktop
shows them side by side. Checkout and read-only views retain Category in
Details. The tour can find the menu inside its FormFlow field, and toggling
lending policies preserves the selected visibility.

Verified the layout in headless Chrome with sample data, including the
transition from 760 to 761 px. The Template has no equivalent editors.

**153.12 · Service ratings and voting** Removed from the current scope
because only Dating is planned for launch. The review found that Community
records interest by provider. The service picker omits those scores, and
the service details show only the number of reviews. No controls changed.

**153.13 · Mobile landing articles** The landing page uses the same four
full DetailCards at both sizes. On mobile each cover precedes the article
text. More articles and paging inside an opened article remain available.
The shared card already stacks in narrow containers. The mobile reading
width keeps that layout up to the existing breakpoint. Template has no
equivalent product article list.

Headless Chrome 159 showed complete text matching all four Dating seed
articles and allowed vertical scrolling at 320, 375, 393, 760, 761 and
1320 CSS pixels. The two-column desktop layout started at 761 px.
All 54 targeted tests passed. EntryLandingComponent covered 436/436 lines,
360/360 branches, 483/483 statements and 110/110 functions.

**153.14 · Compact consent** Frontend `6d1e18777` shows the published privacy
version on the landing page. Accept all and Reject all record the choice
immediately. More options opens the existing document above the panel.
Closing the document leaves the panel in place. Approval dismisses both.
A new policy version asks visitors to review their choices again.

Demo resumes at the profile selector after approval. The Privacy action
in login setup offers the same choices and returns to setup. A refusal
suppresses the automatic prompt for that version and leaves the required
approval pending. The nginx `myscoutee_consent_auto` switch still controls
automatic prompts. Its repository default is 0.

The Angular entry pages share the Base `EntryConsentComponent`. Template
starts with Base's entry page from `a348f45`. It keeps its own policy,
translations and sign-in actions. The landing prompt uses the policy
already loaded by the page. Accepting it without a pending action keeps
the visitor on the landing page. Product-specific eligibility, the demo
continuation and the signed-in behavior from `094c38cdb` stay in MyScoutee.
Chrome verified the Template landing page at 393 and 1320 pixels, including
the detail close action and persistence after approval.

All 201 targeted tests passed on 2026-12-31. EntryPageComponent covered
783/783 lines and 518/518 branches. Headless Chrome 159 checked mobile and
desktop layouts, all six badge colours against the full document, dismissal,
reload, demo and login setup with local data. The version change used a
simulated v2. These checks did not sign in through Firebase.

**153.15 · Community voting, member matching and service feedback**
Frontend `3988eb498` and Go `e45dac9` resolve the questions from 153.12.
The base Community uses Voting Home with its existing announcement and
voting rights. New subgroups default to Member matching. Creators can
choose Voting with the same two-position switch used for Lite and
Advanced. The choice is fixed on creation. Older groups keep Voting.

People set priorities within the active matching group. The weekly job,
priority invitations, Mingle and tournaments respect that group's mode.
Matching Community groups and Work use Dating's Game settings. Services
and votes have no personal priority score.

The case picker shows all visible published services, including those
without reviews. It starts with Distance and offers Relevant and Recent.
A single list request returns feedback totals and averages by service.
Opening the summary loads visible submitted reviews with the worker's
name and scores for quality, reliability, communication and value.
Reviewers, case references and private comments stay private. Grouped
lists use SmartList's first-item positioning under the sticky heading.

On 2026-12-31 the full run passed 5,879 Angular tests and 72 worker tests.
V8 covered all 58,267 lines, 64,963 branches and 14,921 functions.
After the final test changes, all 184 tests in the four affected files
passed. This focused run exercised all four previously missed statements
in unchanged application files. The two runs together covered all 66,236
statements. The Go suite covered all statements
and 29,945 branches using the test database fixtures. The 32 compiled UI
checks passed. Headless Chrome 159 checked mobile and desktop layouts,
reload, both modes, a ballot, Game in both Work levels, picker requests
and scrolling with local sample data. The translation audit still flagged
13 strings in unchanged event screens. Template has no equivalent product
screens or matching jobs.

## MSC-152

**152.01 · React alignment** React in Components, Base and Template now
matches Angular for row timestamps, linked card titles, the initial
horizontal SmartList position, popup menu bounds and compact entry consent.
It handles chat requests, blocks, leaving rooms, notification links and
realtime counters.

SmartList indexes rows by identity and alternate key. Chat actions use
the index and batch read receipts. Reaction details stay current and
loading older history preserves the visible message. On a 300-row list,
React trackBy calls for a last-row lookup, patch and upsert dropped from
300 each to 0, 1 and 2 respectively. This measures store operations only.

On 2026-12-31, the React suites passed in Components (705), Base (1,850)
and Template (17). React line and branch coverage was 100% in each project.
Combined Angular and React reports covered all lines and branches in
the Components and Base shared sources. The local Template build used
packed React Components and Base snapshots. No packages were published.

**152.02 · Sample tests and deployment schema** Each Template server ran
one SampleCard pagination unit test separately. Go and Java had existing
examples. Rust, Python, Node.js, .NET and PHP now have examples using the
same bounds as the live handler. All seven passed. See
`server/app/README.md` in Template.

Rust, Python, Node.js, .NET and PHP accept stable 1.x deployment schemas
from 1.6.0 onward. All five Template artifacts built. The existing Java
JUnit check passed for 1.6.2. The Base report now counts
`ContactPermissionsTest` once under `chat-api`.

**152.02 · Chat access and blocked profiles** Java, Rust, Python,
Node.js, .NET and PHP read `chatAccess` and expose the authenticated
`GET /navigator/chat-access` and `GET /navigator/contacts/blocked` routes.
The reference is the shared Go behavior in Base c51b90a and e493db7
and the Template registrations in ef94d65 and 9af2798. Template has
no separate address book.

On 2026-12-31, all six Template servers matched the Go HTTP responses
on an isolated copy of the demo data. Checks included event expiry,
group invitations, archived and deleted records, cross-workspace profiles,
blocks in either direction, missing profiles, pagination, invalid limits
and absent credentials. All seven served the same public deployment
configuration from the Template 1.6.2 seed. Base Java `check` and Template
`standardTest` passed using locally built dependencies.

**152.02 · Chat decisions and room membership** Base fe4277c, d68ed99
and e309734 align the six Template servers with Go for requests, approvals,
rejections, group invitations, blocking, unblocking and leaving. The servers
use MongoDB transactions on the Template replica set. Counter updates return
the new value directly. A new approval after a block opens a separate private
room. The previous owner can read history up to the archive time.

On 2026-12-31, isolated HTTP checks covered competing decisions on the
same version, repeated leave, two-way notification hiding, edited and
deleted messages, and separate unread counts for both owners. Normalized
group approval responses matched Go on all six servers. The Java checks
and all six Template builds passed. Delivery and retry handling remain
separate from these checks.

**152.02 · Chat pagination** On 2026-12-31, all six Template servers
matched the Go page order, totals and continuation values for date and
relevance in both directions. The isolated checks included ties, missing
unread values, hidden members, numeric offsets and eight target messages
across five pages. A target lookup skips at most one page of newer rows
after counting them. Java Base and Template tests passed.

**152.02 · Notification delivery and counters** Base cafa0e6 aligns Java,
Rust, Python, Node.js, .NET and PHP with the Go chat and delivery behavior
in c51b90a and the retry and unread tests in 2c3ee51. Repeating a chat
decision produces one notification. Reading a message updates the delivery
account even when a different profile owns the chat.

On 2026-12-31, all six Template builds, Base Java `check`, Template Java
`standardTest` and three targeted Go tests passed. Isolated HTTP checks
against Go covered competing decisions, repeated reads, blocked recipients
and a room at 2,147,483,647 unread messages. At that limit the preview
updated and the counters stayed unchanged. MongoDB profiling showed that
all six servers returned the pending request count from the update itself
without a separate read for that count.

The six workers ran with a previously confirmed device and simulated
delivery failures. They retained the confirmation, skipped blocked and
replaced devices, respected active leases and stopped after five attempts.
The checks used an isolated replica set with external push delivery off.
No live provider, manual QA or deployment was involved.

**152.03 · Angular member chat** The Template chat used full thread scans
before extraction (Template 613cd048). Base fa00211 now looks up actions,
reactions, message details and channel counts by ID. Components 3c43aaf
applies a read receipt in one batch, matching the React approach in
Base fd8ca76. Late page receipts cannot change a newly opened channel's
unread count. The MyScoutee home route retains its own event chat.

On 2026-12-31, the 300-row SmartList test updated three rows in two groups
with one state change. It preserved focus and unrelated rows. All 1,297
Angular Components tests passed, with full line and branch coverage of
the SmartList component. The focused runs passed 53 Base chat tests,
seven Template chat access tests and four MyScoutee read-state tests.
The broader Base coverage run was stopped before completion.

Frontend 5cb1b0df8, Template a9ec3f5 and CI 59531af pin the local packages.
The installed files matched the locked archives. No packages were published.

## MSC-151

**151.20 · Pagination and query costs** The Go handlers interpret cursors
differently. Keep each client contract when optimizing the corresponding query.

| Area | Behavior at the start of MSC-151 |
| --- | --- |
| Chat rooms, messages and members | Numeric offsets. A selected message also requires counting newer messages. Room lists use an exact count on full pages. |
| Community cases, scheduled tasks and announcements | Page number multiplied by page size. Preserve the separate calendar range. |
| Invite candidates and feedback | Offsets span two result sets. Account for entries already supplied by the first set. |
| Ratings and events | Go locates a matching ID in memory after building the list. Ratings also sort in memory. |
| Asset search | A MongoDB facet sorts and skips rows while computing the total. |
| Articles | A cursor continues from submission time and ID. Numbered requests still use offsets. |

MyScoutee and Template use the same Base room query. A partial index on
owner, descending date and ID covers active rooms with a missing or null
archive date. The full owner/date/ID index also covers the former shorter
prefix. The upgrade creates the partial index before retiring that prefix.

Measured on isolated MongoDB 8.0.4 against master `51ff49f9a` with 20,000
rooms for one owner, 4,000 archived, tied dates, 20 results and one client.
Each sample included the page and exact count. Five warmups preceded 30
measurements. The same IDs were returned before and after the index change.

| Date order | Keys examined for page | Documents examined for page | Median / p95 in ms |
| --- | --- | --- | --- |
| First page | 24 → 20 | 24 → 20 | 12 / 13 → 4 / 6 |
| Offset 14,000 | 17,524 → 14,020 | 17,524 → 20 | 24 / 56 → 7 / 37 |

The separate count examined 16,000 keys and zero documents, down from
20,000 of each. Relevance still examined 17,524 documents on the deep
page. These are database timings. HTTP latency was outside this measurement.
The two products' upgrade tests check missing and null archive dates,
the final page and a repeated migration. The existing 1.6.2 counter batch
also reconciles member assets and feedback with fresh MyScoutee data.

**151.21 · Chat pages** Both Go consumers continue by date and ID,
with unread count first for relevance. Pending and accepted members continue
by user ID against the current membership. Existing numeric cursors still
work. The admin support list still selects one copy per room before paging.

On MongoDB 8.0.4 the same 20 IDs came back at offset 14,000 and on the
first page. These are medians of 11 page reads after four warmups, excluding
counts. Continuations read one extra row to detect the end after inserts.

| Order | First keys / docs, unchanged | First ms | Deep keys | Deep docs | Deep ms |
| --- | --- | --- | --- | --- | --- |
| Date | 20 / 20 | 1 → 2 | 14,020 → 21 | 20 → 21 | 6 → 2 |
| Relevance | 25 / 25 | 2 → 2 | 17,524 → 26 | 17,524 → 52 | 25 → 1 |
| Messages | 20 / 20 | 1 → 1 | 14,020 → 21 | 20 → 21 | 7 → 2 |
| Roster of 20,000 | 20 / 20 | 30 → 30 | 14,020 → 21 | 20 → 21 | 36 → 31 |

The roster still uses the room's member IDs. A selected message with
14,008 newer messages needed nine keys and zero documents for its boundary
after counting newer messages. The page stayed stable across an insert.
Mocked Go tests cover changed limits, ties, missing members and archive cutoffs.

**151.22 · Community and invite lists** Scheduled tasks reuse one
roster and one group query for names, membership and admin access. With
400 memberships, the same IDs and names at offsets 0 and 340 required
two reads instead of five. MongoDB examined 800 keys and 800 documents
instead of 1,413 / 1,320 on the first page and 1,412 / 1,320 on the deep
page. Median times for those reads went from 14 to 13 ms and 14 to 11 ms.
Group lists skip distance calculation when sorting by update time.

Numbered cases, announcements, votes and candidate pickers keep their page
numbers and existing sorts. The calendar retains its separate overlap query.
Targeted tests cover managed and joined groups, changed group order, payment
scope, blocked contacts and the pending-to-parent boundary. Template has no
corresponding community, event or payment picker.

**151.23 · Ratings and feedback** Go sorts references to visible
ratings. MongoDB returns only the fields used for ratings and campaign
summaries. The first page still checks all buckets for the badge counts.
Subsequent pages look up peers after choosing the latest revision and
matching the requested bucket. Final ordering stays in Go because it uses
both collections, visibility and viewer-specific scores.

For 10,000 tied items the median of three Go benchmark runs went from
8.01 to 3.44 ms for the first page and 7.99 to 2.97 ms after item 9,000.
Allocations dropped from 9.05 to 0.57 MB and 8.89 to 0.41 MB respectively.
With one in four peers in the requested bucket, the MongoDB visibility read
went from 10,000 keys and documents to 5,000 keys and 2,500 documents
(80 to 35 ms median across 11 samples). The first lookup remains unchanged.
Tests verify equal timestamps, distance groups, relevance, blocked profiles,
summary replacement, changed directions and feedback crossing from events
to evaluations. These domains are specific to MyScoutee.

**151.24 · Availability, tickets and events** The occupancy calendar
accumulates only booking days in the requested window. The capacity source
still includes matching records outside the window. Ticket and availability
reads return just the fields the list and its counters use. Event ordering
parses each timestamp once. Hosting and invitations keep their existing order
without sorting a second time.

Go benchmarks with 5,000 bookings and pages of 60 days took 2.27–2.33 ms
on the first page and 2.20–2.36 ms at offset 300, down from 9.34–11.14 ms
and 8.75–8.79 ms. Allocations fell from 6.88 MB to 0.34 MB. Sorting 5,000
events took 1.12–1.20 ms instead of 8.00–8.03 ms with 164 KB more temporary
storage. Tests cover overlap boundaries, reverse dates, pending quantities,
checkout reservations, day totals, event ties and ticket ownership. Service
discovery retains rounded distance and language checks. Asset search still
filters quantity before its count and price or policy sort. Template has
no corresponding domain.

**151.25 · Other list reads** Supply contributions select only the
requested asset with a literal field name after the original access check.
For 60 assets with 400 entries each on MongoDB 8.0.4, both queries examined
two keys and two documents and returned the same ordered entries on every
page. The JSON payload went from 1,807,682 to 29,797 bytes, and the median
read from 34 to 4 ms.

Article and photo continuations already use ordered keys. Admin forests read
one page of component IDs. Game cards count all eligible matches and retain
only the ranked prefix. Campaign pages fetch full records by selected ID.
Saved cards keep account-level status and registration checks. Revenue
reports stream selected fields and active-user charts read the current stats
snapshot. Integration events share the event list optimized in 151.24.
Tests cover contributions, articles, photo visibility, game ranking and
saved cards. Template has no event supply contributions.

**151.26 · Counter refresh and dashboards** Event refresh loads profile
ownership and watch subscriptions once per affected set. Watchlists still
deduplicate event IDs per user and each ticket lookup uses only that
account's holders. A mock checks isolation for a profile and its account.
Admin monitoring and statistics already read one keyed snapshot each.

With 30 accounts, two profiles and three watched events per account, both
versions returned identical mappings. On MongoDB 8.0.4 with the watch
index and 400 profiles, those 60 reads became two. Keys examined went
from 90 to 91, documents from 12,090 to 400 and median time from 34 to
2 ms. With an account index the corresponding figures were 150 to 152
keys, 150 to 60 documents and 48 to 3 ms. For one account, both versions
made two reads and medians were 1 and 2 ms. No HTTP changes.

**151.27 · Local Angular storage** MyScoutee and Template keep their
existing IndexedDB keys. Each full load uses one read transaction and each
checkpoint uses one write transaction. Single entries, including media,
still use targeted reads and writes. The demo bootstrap and offline queues
keep their existing storage layout. Filters continue to read in-memory
tables. Chat history selects the requested IDs from the end of the array
and reverses only that page. It keeps the original upward order.

Offline headless Chrome 159, 3,000 synthetic messages, one warmup and nine
alternating samples per build. Times are medians for the storage operation
alone, excluding application startup and rendering.

| Consumer | Transactions per load or save | Save (ms) | Load (ms) |
| --- | --- | --- | --- |
| MyScoutee | 32 → 1 | 10.9 → 7.6 | 6.6 → 6.0 |
| Template | 6 → 1 | 9.5 → 7.6 | 6.1 → 5.7 |

Both consumers restored the last saved state after 15 pairs of overlapping
checkpoints and retained the previous IndexedDB data after a forced
write failure. A full reset cleared the stored history. The old and new
ID selections matched for 1,502 offsets across 30,000 IDs, including
the two empty pages. A 20-message page now copies 20 IDs instead of
reversing all 30,000. Targeted Angular tests passed in Base (64),
MyScoutee (58) and Template (9).

**Repository branches · 28 December 2026** Checked 32 MyScoutee GitHub
repositories, including the current and retired submodules. The two
archived Template repositories retain `feature/msc-139-frontend-base`.
The frontend tip matches its master at `6dbc52d`. The server tip `4d47675`
was imported intact into Template at `4105523` before consolidation in
`f4737b1`. Removed the duplicate local frontend branch.

## MSC-150

- **150.01 · Angular routes** The existing entry page accepts
  `/{lang}/{mode}` and `/{lang}/{mode}/articles/{slug}` in English,
  Hungarian, German and Spanish for Dating, Work and Community.
  Startup uses the requested language and mode for the first content
  request. Root, query mode links and invitation redirects remain supported.
  MyScoutee declares its routes in Angular and nginx. Template uses the
  shared default entry without MyScoutee workspaces.
  Verified 24 route variants in Angular, the generated nginx inventory,
  and five direct mobile Chrome visits with one content request each.
- **150.02 · Article links** Cards link to the localized article by content key.
  The existing popup follows Back, Forward, close, reload and slide changes.
  The Angular popup leaves history to the router only for linked views.
  Verified mobile Chrome navigation and footer links, 33 Angular entry and
  content tests, 36 shared navigation and popup tests, and a Go query test
  with a mocked database.
- **150.03 · Go public content** Go renders the deployed Angular shell with
  localized text and published article links. It looks up translations by
  workspace and content key, sanitizes article HTML and uses the existing
  public media endpoint. The nginx internal listener serves the raw shell
  only to the renderer. The public response retains runtime and consent SSI.
  Tested mocked Mongo reads, four languages, matching and mismatched
  workspaces, missing articles, media and mobile Chrome navigation.
- **150.04 · Search and sharing** Localized pages provide a canonical URL,
  Open Graph metadata and alternate languages. Article pages also include
  JSON-LD. Base preserves server metadata through branding updates and
  clears article-specific details on route changes. Template retains its
  default branding. Verified Go escaping, Angular and Template unit tests
  and mobile Chrome navigation including a direct article reload.
- **150.05 · nginx and indexing** The published sitemap is linked from robots.txt.
  Private and token-bearing pages return noindex. Both deployment paths
  serve public HTML directly. The KVM smoke check covers the sitemap,
  canonical links, token exclusion and missing articles. The upgrade also
  exposed the old friendship index names and a mongosh string check.
  Tests cover both index names without renaming or dropping stored indexes.
  The identity assembly now follows the monolith's shared chat observer
  (Backend 42273ad, Template ef94d65). The lab builds each Angular product
  through its own production script (frontend 351d65062, Template 7ad31ab). Verified 64 distinct public
  URLs on each target, including canonical tags, article JSON-LD,
  noindex and 404 responses. On both, a temporary article was absent
  while in draft, appeared on publication and disappeared on withdrawal
  and trash. The KVM public smoke suite passed all 29 checks.
- **150.06 · Campaign measurement** The nginx report groups landing visits
  by channel, medium and approved campaign code. It separates possible
  browser handoffs and tracks registration, onboarding and the first
  saved rating or successful join request. Opt-in Go outcomes exclude
  empty rating syncs and distinguish demo and returning logins.
  Four mocked Go tests and 29 report tests passed. Keep outcomes disabled
  pending the [deployment review](../TODO-live.md#msc-150--public-pages-and-acquisition).
- **150.07 · Advertising review** The seeded terms require adults and the
  profile picker identifies demo profiles. “Start exploring” alone does
  not explain the demo. Disclose it prominently before using paid traffic.
  [Google](https://support.google.com/adspolicy/answer/15328393) requires
  dating certification. Meta approval remains unverified. Its public
  policy page was inaccessible during review. A [secondary source](https://mobipium.com/blogs/news-blog/dating-ads-facebook-instagram-meta-policy)
  reports a written permission requirement. [OpenAI advertising policy](https://openai.com/policies/ad-policies/)
  excludes dating apps. Organic search access is a separate check.
- **150.08 · Google Play preparation** Recorded the post-publication listing
  checks and the comparison of acquisition costs in
  [live tasks](../TODO-live.md#msc-150--public-pages-and-acquisition).
  No store experiment or paid campaign was run.

### Landing articles and Game settings

- Desktop titles link directly to the full article. Mobile cards use the
  right-aligned gold book action. Shared SmartList keeps both arrows within
  the mobile gutter. The shared full-height article popup anchors them to the
  frame when a new excerpt changes the header height. Template uses the same
  package with its default cards and no product landing page.
  Checked 32 shared tests, 21 Angular landing tests, 5 Template tests and
  360 px Chrome hover, press and paging in both views.
- Game settings explain weekly matching and the “Only met once” condition
  in four languages. The two related switches use distinct shades.
  Checked translations, seed data, Home tests and mobile Chrome at 320 px.

### Workspace availability and mobile controls

- **Workspaces** The original deployment-wide MongoDB setting was
  retired in MSC-153. The installer and nginx now own the entry points.
- **Offline and logout** Switching modes offline changes the current view
  without sending an account update. Verified access to Tickets from Lite
  offline in Chrome. Product and Template use the localized logout error
  without including the failed request URL.
- **Card menus** The shared Angular outlet uses the visible height even for a
  short list. Menu triggers keep their size when their label changes to
  Close. In Chrome the Riverside announcement and poll showed four and
  five actions respectively, with a 32 px trigger before and after opening.
- **Mobile Home** AppMenu shares spare space between the four buttons and
  their inner margins. Below 19.75 rem only buttons with a visible label
  omit their icon. Checked all four languages at 320, 360, 375, 390, 410 and
  430 px in Chrome. All labels fit on one row.
- **Compact buttons** Labelled buttons share the same horizontal padding
  in compact menus. Sub Events showed 9 px on each side at desktop width
  and at 375 and 320 px. Verified the Events card trigger stayed at 28 px
  when opened. Checked AppMenu, Sub Events, Home and Template tests.
- **Home shortcuts** Dating, Work and service discovery show Ratings and
  Chats. Community groups show Voting and Chats between the status selector
  and the create action when those controls are available. The member
  Activities row contains Events, Feedback and Payments. Friends only
  profiles can open Ratings and Chats in both Lite and Advanced. Game
  and Filters keep their existing visibility rules. Blocked accounts can
  reach their support conversation from Home. Template hides the Home
  controls and has no corresponding member shortcuts.
- **Impressions** The avatar badge opens the existing popup in Lite and
  Advanced. It replaces the two-column section and has no unread count.
  Go and Angular local mode store two points per completed event hosted
  or attended, one for submitting feedback and up to three for the rounded
  average rating received per event. The profile returns the saved score.
  Bronze starts at 5, Silver at 20, Gold at 50 and Platinum at 100.
  Chrome checks at 320, 375 and 1140 px confirmed the badge and edit
  button extend equally beyond the avatar. The shared HeaderCard supports
  both actions. Template has no Impressions feature.
- **Live Mingle tables** The member header shows the existing table action
  in Dating, Work and Community, including Lite. It keeps its place when
  the workspace selector is absent. Below 375 px the action keeps the
  table icon and accessible name in the top row. The red dot belongs
  to the table action. Checked assigned, waiting and ended states with
  simulated Mingle responses in Chrome and ran the menu and store tests.
- **Chat access and invitations** The side menu opens Events. Invitations
  stays in Activities and each pending event invitation also appears in
  Chats → Requests. Go and Angular local mode write a separate request per
  event and recipient. Automatic invitations carry the event end time so
  expired requests drop out of the list. Responding in either list uses
  the event action.
  A private chat with the same person keeps its own permission.
  The shared request popup in Base (previously c51b90a) delegates event
  replies to MyScoutee. Template (ef94d65) uses the same private chat flow
  without an event controller.
- **Chats header and dates** Contacts, Requests and Blocked use compact
  controls on mobile. Contacts opens the existing address book. Chat and
  request rows show the localized timestamp at bottom right. Requests
  groups entries by the day they were sent. Verified in Chrome at 320 px
  and desktop width with five matching requests and one access read.
  Opening an invitation reuses its pricing and basket response.
- **1.6.2 data** Fresh installs initialize `chatAccess`. The update
  renames `contactChatAccess` and creates missing requests for existing
  invitations. Both Go apps use `/api/navigator/chat-access`.
  Verified the two projects against their own demo and E2E seeds,
  including a second migration run. Focused Go tests use offline driver
  replies. Angular tests cover local decisions, counters, menus and dates.

- **Assets and Ticket** Activities now lists Assets after Events. The
  profile supplies the total for Transport, Accommodation and Supplies.
  Ticket opens separately and stays available offline. The side menu
  groups Events, Assets, Ticket, Feedback and Payments in one row.
  New members start in Lite. The switch is enabled by default and the
  upgrade keeps explicit deployment settings and saved choices.
- **Side menu counters** The Advanced count excludes shortcuts moved to
  Home and Chats. In the refreshed demo, Alex Turner had 20 Events,
  8 Groups and 1 Feedback item. Advanced showed 29. The closed workspace
  selector showed 34 including two Work events, two applications to
  groups he manages and one invitation. Checked the menu in mobile Chrome
  and verified separate Assets (2) and Ticket (8) counts on Nagy Eszter.
  Run `node frontend/angular/scripts/sync-work-seeds.js --menu-counters-only --check`
  to check the demo and E2E asset and feedback counts.
- **Notification counters** Replacing just the users or inbox fixture
  during development could leave the other collection out of sync.
  MyScoutee and Template share the same import path from MSC-138.
  Both now recount visible unread notifications after either file changes.
  Verified both imports with isolated MongoDB tests and checked the bell
  before opening the inbox in Chrome.

## MSC-148

### Chat and Game follow-up

- **148.05.4 · Invite members** The main Chats row uses the linked
  event, sub-event or group invitation workflow and its multiple selection.
  A private chat still uses the Met picker independently of Contacts.
- **148.05.6 · Block** The linked chat uses the viewer’s recorded inviter.
  Acceptance preserves that identity. Leave keeps its own permission.
  Missing invitation history, self-joins and unavailable inviters do not
  fall back to the last sender or event organizer.
- **148.06.01 · Game** The Home button opens Game settings. Either weekly
  option enables Game. Switching both off pauses ratings. The stored
  enabled flag follows these choices. Preferences remains Advanced-only.
- **148.06.01 · Meet again** The nested switch limits repeat groups to
  people met once. The planner checks both profiles before grouping.
  The setting stays saved while Meet again is off. Only active options
  count toward the badge.
- **148.06.01 · Home cards** Meet new people controls discovery in both
  directions. With only Meet again active, Home explains why new cards
  are paused and why only one weekly room is possible. Profile visibility
  takes precedence. Existing event ratings remain available.
- **Checks** Focused Go and Angular tests cover the room picker, inviter,
  participation, discovery and matching. Compared fresh and upgraded
  demo and E2E profiles. At 320 px all four languages fit with Meet again
  on or off. Checked the linked group invitation picker in Chrome.

### Verification approach

Use the same Angular controls in local mode, demo and authenticated
sessions. Check local persistence without API calls. Prepare display
values in TypeScript and keep the guides aligned with visible controls
in Lite and Advanced. React is outside this scope.

Use focused Angular tests and the existing Go mocks for regression
coverage, with E2E for full workflows. For performance-sensitive changes,
compare the same fixtures, build and warm-up. Check server timings,
repeated reads, requests, time to usable UI and scrolling on the affected
devices. The entries below record what was tested. Outstanding checks
remain in the development TODO.

### Settings, profiles and demo

- **148 · Local guides on reload** The direct Game route now initializes
  the current language through the existing static content service.
  The MyScoutee guard (150a33d29) skipped this on restored sessions.
  Template already prepares local content in the shared guard and
  demo bootstrap (Base a348f45). Eight router tests passed. Headless
  Chrome reloaded the same local session in Hungarian and English at
  360 px with no help or privacy errors and no backend requests.

- **148.01** Moved app setup to the Settings menu (1cc8a95e9).
- **148.02** Packaged the deployment switch for Lite and Advanced.
  The same build supports both settings. Lite keeps the Preferences
  options in Rates and hides Social and Suggestions (31e5b2eca).
- **148.03** Separated Standard and Host only into `profileType`.
  Visibility remains independent. Updated the profile editor, local
  data, fresh MongoDB initialization and the upgrade path (2551c84a0).
  Superseded before release by 148.06.01.
- **148.08** Updated the demo registration action after loading or
  submission finishes, including on mobile (Base dd95969).

### Matching and recommendations

- **148.06.01 · Game settings** Replaced the unreleased user profile type
  (MyScoutee 2551c84a0, Template 8dd64de, Base 188e46d) with independent
  visibility and participation. Base c8b5ac3 and Template 119d997 keep
  shared visibility. Game choices belong to MyScoutee. The 1.6.1 upgrade
  preserves visibility and saved settings on retry. Tested both 125-user
  fixtures and the four Template profiles. Fresh dev import verified.
- **148.06.01 · Home** Both modes use the same visibility rule. Game
  opens from the loaded profile, Preferences appears only in Advanced.
  Game off prevents Game votes and discovery, preserving event ratings.
  Updated guides, promotional eligibility and admin counts. Mobile Chrome
  verified demo saves and reload, zero API calls on open and a disabled
  control for Friends only. Checked widths 320, 360, 390 and 1366.
  Focused local, HTTP and Go tests include saved choices and visibility.
  On a 360 px screen, serverless Angular preserved both Game settings
  through Public → Friends only → Public. Confirmed Hungarian controls,
  the saved badge and Advanced Preferences after reloading. The app
  made no backend calls.

- **148.06.01 · Weekly rooms** New and previously met groups run
  independently on Wednesdays at 03:00 UTC. Each rule has its own
  participation settings. Each Dating workspace draws from public
  Game profiles without requiring an event signup. The new round
  excludes past contacts. The repeat round excludes a third meeting
  if either profile or the job requires it. Weekly rooms last seven
  days. Completed meetings are processed before the next assignment.
  The existing planner receives equal, even minimum and maximum
  room sizes and requires equal numbers of men and women. Both weekly
  jobs default to six seats. The organizer's invitation priorities
  and event stage capacities remain separate. The six-person manual
  scheduler fixture disables balance for its two three-person tables
  and restores the original rule during cleanup.
  Disposable MongoDB checks cover 3+3, a configured 4+4, insufficient
  and unbalanced pools, and a two-seat run with 100 players across
  three weekly slots. Set MSC_WEEKLY_TEST_PORT to the local MongoDB port
  to include TestWeeklyRoomsMongo. Shared Base scheduling respects
  activation time. Template has no MyScoutee room jobs.
  Verified fresh MongoDB seeds, two repeatable 1.6.1 upgrades and
  an isolated server restart with a partial retry. Neither job backdated
  a round or duplicated rooms or welcome messages.
- **148.06.02 · Matching** The planner checks blocks and quotas during
  selection, fill, fallback and swaps. With gender balance enabled, every
  room must have equal numbers of men and women, including when filling
  an existing room. A 2–4 seat range permits 1+1 or 2+2. With balance
  disabled, three people can also share the room. It recomputes connectivity only
  in the affected component (994 of 9,994 remaining people in the
  10,000-person benchmark). Swaps use positive cross-group edges and
  preserve traversal order. Results matched exhaustive scans on 120 graphs.
  On five groups with three cross-links, a pass took 59 µs versus 189 µs,
  with 3,256 extra bytes allocated. The 600-person benchmarks retained
  100 rooms for separate groups and 85 for one chain.

- **148.06.03 · Home and Rates** Home excludes blocks between the viewer,
  each proposed pair and mutual contacts before ranking. A remaining
  eligible mutual contact can still connect two people. Suggestions use
  the same exclusions before counting, paging and saving. Local and Go
  tests cover both directions and unblock. In an isolated HTTP fixture,
  all pages contained 372 eligible pairs while blocked, 401 on unblock.
  Given and Received counts matched the rows (4/3 then 5/4).

- **148.06.04 · Event priorities** Existing attendees keep their seats.
  Automatic invitations check blocks against the host, accepted members,
  invitees and earlier selections. Pending applicants and disqualified
  people remain ineligible without excluding others. The local invitation
  picker and Mingle use the existing roster rules. Go tests cover both
  block directions, preserving attendance and rechecking before a write.

- **148.10 · Initial Home filter** Registration stores the existing
  gender-dependent filter through a MongoDB insert-only upsert. Verified
  both genders on the real HTTP handler and MongoDB in an isolated demo
  fixture, including a public and a friends-only profile. The profile read
  returned the stored values and a later profile save preserved a custom
  range and empty selection. All 56 seeded account filters in each of
  demo and E2E already matched. Local persistence and the +1 badge passed
  focused tests. No API, Home or badge changes were needed.

### Landing articles

- **148.07 · Mobile featured articles** The landing popup uses the loaded
  featured cards in carousel order. SmartList 4719539 accepts an optional
  initial index for horizontal lists. The popup follows its cursor for date,
  title, excerpt and body. More articles and desktop keep the single view.
  The Template has no featured landing popup. Its two installed list tests
  passed along with four SmartList and six landing tests. Mobile Chrome
  verified both ends, arrows, swipes and native vertical scrolling without
  additional data requests at 320 × 496 and 360 × 844.

- **Cold starts** MyScoutee and Template now give immutable JS/CSS
  bundles a separate nginx request budget. Both inherited the same
  locations (938273276 and fb6dbf1). API limits and unknown-route policy
  are unchanged. Both configurations passed nginx validation. Two rapid
  uncached Chrome loads produced 43 HTTP 429 responses before and none
  after, including a repeat at 105 ms latency.

### Reports and chat

- **148.05.7 · Opening rooms** On mobile Chrome (390 × 844, 125 ms
  simulated latency) the random room panel opened in 39 ms after the
  row click. One list request and one message request. A fresh navigation
  to the notification URL opened the target panel in 965 ms with one
  by-ID lookup and one message request. Both sockets upgraded once.
  These are single panel timings, excluding message rendering. Focused
  Go tests covered event and support permissions.

- **148.05.7 · Notification targets** Incoming requests open Requests.
  Approval and rejection open the Chats list in both apps. The navigator
  avatar opens the same side menu tested above. The previous workspace
  handler (53c28c930) still routed decisions to Contacts. The shared
  handler (4fcb5ae) handled incoming requests only. Verified both routes,
  random-room attribution and support rows with focused Angular tests.

- **148.05.3 and 148.05.7 · Event discovery** A blocked organizer's
  events disappear from Explore and Following before paging. A visitor
  cannot use a direct link to join or follow. An accepted participant
  retains access to the existing event. Unblocking restores the previous
  follow. Verified in Go, local Angular and the isolated participation
  flow. Event discovery and organizer following belong to MyScoutee
  (backend 69eef9f, frontend 150a33d29). Template has neither feature.

- **148.05.3 and 148.05.7 · Notifications** A personal block hides
  earlier notifications from the other person in both inboxes, including
  open lists, direct reads and counts. Removing the last block restores
  the prior read state. Direct delivery checks the pair when queuing
  and again when resolving devices. Tested in Base, both Angular
  consumers and the Go demo flow. On the same 13-row inbox the old
  and new queries each examined 13 keys and 13 documents.

- **148.05.3 and 148.05.7 · Contacts** A block hides both linked
  contacts in the address book and chat snapshot. Counts reflect the
  visible entries. Saving another contact keeps the hidden entry.
  Explicit deletion removes the owner's entry without lifting the block.
  Checked both directions, a third viewer and unblocking in Angular
  local mode and Go E2E. The indexed lookup examined one key and one
  document for a viewer with no incoming blocks among 221 profiles.
  Template registers chat access without an address book (59d521f).

- **148.05.7 · Departure and membership** The isolated Go tests use
  two demo logins for one recipient. Leave closes the second socket.
  The next message queues no alert for the former member. Opening the
  old message by ID after departure shows the original image until
  deletion. Event admin changes preserve a second event room, and a
  personal block and unblock preserve the roster and linked rooms.

- **148.05 · Guides** The Chats guide targets Requests and its row
  actions. The old Contacts filter step is gone. The profile guide
  points to the visibility panel and the report shield. The shared
  guide uses Template's chat and profile contexts. Verified the three
  MongoDB catalogs against local guide fields and translations in
  four MyScoutee languages and both Template languages.
- **148.05 · Shared implementation and loading** Base owns private
  chat membership, requests, messages, blocks and history for both apps.
  MyScoutee owns event participation and report review. On a 390 px
  Chrome viewport, opening Chats from the menu in Advanced and Home
  in Lite fetched one page each. The request and block controls were
  visible before opening their lists. Opening Requests and returning
  did not fetch the channel page again.

- **148.05.7 · Chat loading and privacy** The first chat page can stay
  pending while the header shows the profile's request and block counts.
  A newer zero survives page completion. Rates and request rows stay
  unloaded. Local and HTTP tests check the limited blocked list, both
  profile directions, a third viewer and unblocking. Read receipts in
  the group omit the blocked pair.
- **148.05.7 · Archive paging** Checked stored messages with equal send
  times at a page boundary in local Angular and Go E2E. Across four
  server pages the 63 tied items appeared once and in ID order, including
  a targeted jump. The archive stayed read-only.

- **148.05.7 · Paid event chat** The E2E server now has the simulator
  webhook setting already present in dev. The Go handler verifies the
  demo signature separately from Stripe. The event participation test
  confirms zero rooms before bank approval and one after capture and
  webhook replay. The simulator settings are restored after the test.
  Template has no event checkout or payment simulator.

- **148.05.6 · Event invitations** Both entry points use the event
  member workflow. A pending invitation or an outstanding approval leaves
  the room inaccessible. Acceptance grants access to the existing room
  for that event, sub-event or group. Checked retries, parent isolation
  and departure with Go, local Angular and the event participation E2E flow.

- **148.05.5** The room retains its creator and creation time, the first
  member to expand it into a group and the time of that change. Each
  invitee retains their own inviter and invitation time. Earlier rooms
  with unknown history keep those fields empty.
- **148.05.6** Group members can block their own inviter by name in the
  shared confirmation. Leave remains available without a known inviter.
  Repeated chat and event invites preserve one pending invitation and count.
- **148.05.7** Verified four people joining the same room in stages, the
  original timestamps after reopening and the last member blocking only
  their inviter. Both active members saw names, photos and quoted authors.
  The blocked identity disappeared from the archived messages on departure.

- **148.05.4 · Member actions** The chat header opens the existing
  event, sub-event or group member menu with its permissions and invitation
  workflow. Private chats retain the chat member list and Met picker.
- **148.05.4 · Account erasure** Added a Base Go regression for removal
  of photos, previews and voice clips and redaction of replies to the
  erased sender's messages. Other senders' attachments stay untouched.

- **148.05.4 · Linked rooms** Leaving an event also archives the member's
  accepted sub-event and group rooms. A full event refuses restoration
  without changing the snapshots. A successful return restores those
  memberships and leaves independently exited rooms archived. Checked
  in local Angular, Go and the event participation E2E flow.

- **148.05.4 · Delete contact** Only the owner's address book and count
  change. The peer keeps their entry and receives no notification. The
  approved chat still accepts messages. Verified in Go, local Angular
  and the chat requests E2E flow.
- **148.05.7 · Stale approvals** Replaying an old approval after leaving
  cannot reopen a direct chat. Checked in local mode and over HTTP.

- **148.05.4 · Tournament rooms** Voluntary departure uses the event
  membership workflow to update the affected tournament rooms. Unrelated
  rooms stay untouched. Verified in Angular local mode, Go and the
  event-participation E2E run. The generated-room index reduced the test
  lookup from scanning 307 events to one indexed match.
- **148.05.7 · Upgraded chat counters** Recalculate unread badges from
  active chats on upgrade. All 125 profiles in each of the demo and E2E
  databases matched the fresh seeds, including on migration retry.

- **148.05.3 · Earlier event notices** Archived history keeps the action
  readable in system messages and quotes when older data contains a name
  without a participant ID. Active messages keep their original text.
  On departure, the server links older matching previews to the last
  message so a later deletion can clear them. Covered by focused Go and
  Angular tests. Template has no event notices.

- **148.05.4 · History at departure** The owner's archived chat stays
  out of active lists and counters. The existing message page uses
  `archivedAtIso` to select the text available on departure, including
  unread messages. Active users see the latest text. Go stores prior
  text and edit times within the same message, keeping the unique key,
  paging index and one count per message. Local mode uses its existing
  per-owner history. No archive menu entry was added.
  The two-departure E2E case covers repeated edits, message jumps, later
  sends and deletion. On the local 41-message fixture both current and
  archived 20-row pages examined 20 keys and 20 documents without a sort.

- **148.05.4 · Deleted messages** Deleting a message also clears quoted
  text and the departed member's preview by message ID. Local edits leave
  the departed copy unchanged. Verified with the existing Base tests,
  both Angular consumers and the two-session chat request E2E flow.

- **148.05.7 · Late chat pages** Activities starts loading Chats and Rates
  while the next popup is prepared. A chat page cannot overwrite another
  profile's badge or a newer unread count, including zero and changes
  between categories with the same total. Six focused Angular cases passed.
  Template uses the Base chat list directly and does not apply the
  MyScoutee Activities page counters.

- **148.05.7 · Initial chat counts** The demo and E2E seed normalizer
  totals unread messages on active rooms for each profile and channel.
  The local demo already derives these counts from chats. Verified all
  seeded profiles after the dev demo import. Alex Turner's full count
  was 793, including 337 event and 456 group messages.

- **148.05.1** Profile reports and contact message reports use the
  existing report form without requiring an event. The shield is on
  the profile popup, including profiles opened from Home. It opens the
  report form without offering **Block**. Event reports retain
  their organizer and membership checks (c82006465).
- **148.05.2** Moved incoming requests to the shared, lazy-loaded
  **Requests** popup. It uses the profile count, SmartList, **Accept**
  and **Reject**. Closing it preserves the underlying chat list.
  Notifications open the same view. On mobile and desktop,
  **Request chat** sits at the right of the filter row below Close
  (a9486ffbe, dff0fbf61, a4b8b0140, Frontend 1836c83be).
- **148.05.2** Chat reads the stored roster. Event invitations stay in
  Events until the participant is accepted (924e514db).
- **148.05.2 and 148.05.6** **Request chat** uses the **Create contact**
  member picker, including multiple selection, deselection and the basket.
  Confirming a selection creates no address book entries. One recipient
  gets a direct request. Several recipients receive individual invitations
  to one room through the member invitation flow. A separate conversation
  starts in Chats and leaves any existing group and history intact
  (Frontend 1c9b5742d, Backend 69a71e0, Base b2573b5).
- **148.05.2** The requester can open the room immediately and keep
  writing while invitations are pending. Optional confirmation text is
  the first message. Each recipient who accepts joins the same room and
  history. The request keeps its `pending`, `approved` or `rejected`
  state. Rejecting a request leaves the other invitations unchanged.
  The response updates the visible chat list under its current filter
  (Base b2573b5).
- **148.05.2** When the profile's pending count changes, the open
  Requests popup refreshes its visible rows through SmartList. A local
  decision already supplies the updated rows. Angular tests simulate
  arrival and rejection in another session, check for extra channel
  reads and cover a decision during the first page load (Base 8c37534).
- **148.05.2** MyScoutee now applies the pending request count from the
  realtime response while Activities is open. The active chat list
  retains its own unread totals when the pending count drops to zero.
- **148.05.2** While Requests is open, a decision from another session
  refreshes the visible chat page on approval. Rejection and incoming
  invitations update only the request list. MyScoutee refreshes All
  and Contacts only. Local approval still inserts the returned room
  directly (Base 436896c, Frontend 626e72dd0).
- **148.05.2** **Request chat** lists people the user has met, including
  saved contacts and people with no previous direct chat. Only **Create
  contact** excludes saved contacts. The optional opening message accepts
  up to 160 characters. Later messages use the regular chat limits.
  The toolbar and confirmation use the green action (bdff2e69c, 99728a283).
- **148.05.6** The row menu and the open standalone chat use the same
  multi-select picker. Both exclude members and pending invitees of that
  room before paging. The selection sends requests into the same room,
  even for one person. Acceptance adds the member and rejection makes
  them eligible again (Frontend 85c2643f8, Backend fa28bc8, Base f29c869).

### Checks for chat requests

- **148.05.2** Base now derives the request list and pending count from
  the viewer's role and the permission change. The existing Go operation
  records the previous status for retries. Local mode uses the same
  transition. No channel type or event state enters the calculation.
- **148.05.2** In `chats/request-decisions`, two isolated Chrome sessions
  received the same request. The row offered only **Accept** and **Reject**.
  Both actions cleared the request and its badge in both windows. The
  observer's Event filter, scroll position and unread counts stayed in
  place. Opening Requests did not reload the underlying channel list.
- **148.05.2** Local event joins and completed checkouts now update
  room membership through the existing event chat sync before the same
  IndexedDB flush. Pending and repeated joins skip this write. Targeted
  Angular tests cover invitations, payment and the stored room roster.
  MyScoutee owns event participation. Template has no event join flow.
- **148.05.2** Headless Chrome opened and closed **Requests** from Lite
  Home at 390 px with **All** and at 1440 px with **Event**. The chat
  list stayed at 580 px in both runs. The filter and unread counters
  were unchanged. Each run read chat access once without reloading
  channels. Base store tests cover failed decisions, retries and a
  counter change during the first page read.
- **148.05.2** In the Go E2E case `flows/event-participation/join-feedback`,
  one guest receives a host invitation and another applies for approval.
  Neither pending membership creates a chat request or lists the room.
  Accepting the invitation adds only the guest. Host approval adds the
  applicant to the same event room. Both see a single copy.

Focused Angular tests cover the picker, request decisions, local messages
before acceptance and history after joining in MyScoutee, Base and Template.
Mocked Go tests cover the sender's room, opening message, retries, independent
decisions and overlapping group acceptances. Headless Chrome at 390 and
1440 pixels verified selection, deselection and re-selection, entering text
in the confirmation dialog and cancelling without sending a demo request.

The **148.05.2** backend E2E case `flows/chat/requests` uses two logins
for one recipient. A stale decision preserves the invitation and badge.
Retrying an approval produces one room. Direct and group requests work
with and without opening text. Two recipients accept concurrently and see
the same roster and messages sent before approval. The third invitation
stays pending until declined. That recipient has no room or history access.
All address books stay empty. The case passed on the isolated Go stack.
Both E2E web builds consume the same local snapshot files as their
respective Angular workspaces.

### Standalone chat membership

- **148.05.4** Base handles **Leave** for private and group chats,
  including a requester with pending invitations. The action removes
  the SmartList row, archives the departing member's copy, updates
  counters and withdraws that member's pending invitations. Remaining
  members can still send messages. The last departure leaves no active
  row. No block or address book change is involved.
- **148.05.7** Targeted Base, Template and MyScoutee tests covered
  the menu, a single local delay or HTTP request and the returned
  counters without an event lookup. The Go request E2E case covers
  retries, pending invitations, the last departure and group re-entry.
  In both Go and local mode, a returning group member sees messages
  sent during their absence once they accept the invitation.
  The Go case also confirms that inviting a returning member twice
  keeps one pending request, version and badge. A separate private
  request leaves the existing group intact.

### Event chat membership

- **148.05.4** Sub-event and group chats use the existing member action
  and a translated confirmation. The shared Base departure operation
  updates the remaining roster and archives the departing copy.
  In the isolated participation test, leaving each child twice archived
  only one row, left the peer active and kept the parent room unchanged.
  Focused Go tests covered permissions, retries and the unread debit.
  Angular tests checked both menu actions and local storage. Template
  uses the same departure operation for standalone chats.

- **148.05.4** Go and Angular local resolve the main room by event owner
  and channel, preserving the room ID for history and member notices.
  The demo's 537 main-event rows have distinct room and event IDs.
  For an eight-row room, MongoDB examined 8 documents with the new
  resource index, down from 537. The query planner selected the index
  without a hint. The fresh install, seed and 1.6.2 upgrade use the same
  index definition. Targeted Go and local tests also verified that
  a roster change creates no missing chat. Template has no event channels.

- **148.05.4** Main event chat rows use the existing event leave action.
  The page uses its existing member query for eligibility. A single
  translated confirmation covers both consequences. The call removes
  only the membership, returns both sets of counters and removes the
  chat row on success. A denied leave keeps the row. The focused Go
  and Angular tests checked eligibility, failure and a single local
  delay. The Go participation E2E case verified the returned counters
  against stored data and on retry. Template has no event actions.

- **148.05.4** Go and serverless Angular retain each departing event
  member's chat row and preview, clear unread counts and exclude the
  row from active rooms. Disqualification and reinstatement sync the
  main event and affected tournament rooms before membership notices.
  A status change alone does not create a chat. Template shares the
  Base archive operation and has no event roster.
- **148.05.4** The isolated Go participation case covers disqualification,
  a rejected write, a message during absence, reinstatement, removal,
  a pending invitation, acceptance and repeated voluntary departure.
  Angular tests check the stored preview, unread count and restored
  history.

### Personal blocks

- **148.05.3 · Visibility** A block in either direction prevents profile
  access and direct interaction, including through mutual contacts and
  shared events. Apply the rule before counting and paging in Go and
  Angular local mode, including direct access and live updates. Only
  the person who blocked someone sees their card in Blocked, without a
  profile details action. While both people are active in a shared chat,
  message authors retain their names and photos.
- **148.05.3 · Community evaluations** Resolve workspace profiles to
  their accounts before filtering evaluations. A Go test uses unrelated
  profile and account IDs and covers paging, counters and direct writes.
  In local Angular, blocking hid all 13 pending evaluations and unblocking
  restored all 13. Stored totals were preserved. These evaluations are
  specific to MyScoutee.

- **148.05.3 · Community services** Hidden providers and service owners
  are excluded from discovery, direct links, recommendations, invitations
  and appointment requests. Checked both block directions and an already
  known slot. The service owner retains access. Two Go tests and ten
  local Angular tests passed. Template has no service marketplace.
- **148.05.3 · Photo feed** New and seen photos exclude hidden creators
  before sorting, counting and saving views. The Go sync shares one
  indexed reverse lookup across all three operations. Verified with
  offline MongoDB commands and three Angular tests. The local test
  uses approved posts and verifies the IndexedDB update function.
  This feed is specific to MyScoutee (69eef9f and 150a33d29).

- **148.05.3 · Assets** Asset discovery applies account blocks before
  paging, including when a workspace is selected. Direct access and
  new borrowing requests use the same rule. Game participation does
  not control local asset visibility. Existing bookings are retained.
  Tested with offline Go commands and five local workspace tests.
  On the same 50-asset demo data, both discovery filters examined
  50 index keys and the new filter read 48 documents instead of 49.
  MyScoutee owns this flow (backend 69eef9f, frontend 150a33d29).
  Template has no asset marketplace.

- **148.05.3 · Event feedback** Go and local Angular exclude blocked
  participants in either direction before selecting cards. Saved responses
  omit hidden authors and targets. Shared event membership is unchanged.
  Two offline Go tests and seven Angular tests passed. MongoDB used the
  existing block index with zero documents read for a viewer with no
  incoming blocks among 124 profiles. The event feedback flow belongs
  to MyScoutee (backend 69eef9f, frontend 150a33d29). Template has no
  corresponding event controller or local feedback service.

- **148.05.3 · Event membership notices** New notices in Go and local
  Angular store the participant ID separately from the action. Active
  members see names. After a departure, a blocked peer sees “A member”
  in history, quotes and previews. Other readers still see the name.
  Go loads the subject in the existing page query. Notifications use
  neutral text. Message edits skip archived previews. Checked both
  invitation and approval paths on the isolated Go server and inspected
  the saved messages. Template consumes the same Base reader (618658d)
  and has no event writer.

- **148.05.3 · Blocking during a call** The isolated Go E2E request flow
  joins the caller and two recipient sessions over real WebSockets. Both
  recipient sockets close on block. Only the caller stays on the roster,
  can still post and read the history, and the shared group stays active.
  The new message queues no notification for the blocker. After Unblock,
  the archived room rejects writes (403) and a new accepted request opens
  a distinct empty room. The local contacts test also checks that the
  archived copy remains unchanged. This covers signaling, not media quality.

- **148.05.3** Blocking closes the blocker's open private chat sessions
  through the existing socket and call teardown. The other participant,
  group rooms and the other database retain their sessions. Both applications
  use the same chat session registry for permission changes and messaging
  (Base e728333, Backend a9d7d84, Template 84db4e8).
- **148.05** Dating Lite offers **All**, **Private** and **App support**.
  Private follows All in Advanced too. The filter and both direct and group
  private rows use the same purple palette. The existing contacts counter
  and channel type are unchanged (Components 3907e79, Base be80820,
  Frontend 5ce94949c).
  Lite All filters before counting and paging in MongoDB and local storage.
  Home, the side menu, the All badge and live inserts use the same selection.
  With 11 interleaved channel types, the local SmartList returned only the
  three supported rows across two pages. Mobile Chrome showed 47 total
  in Advanced and zero in Lite on the same demo profile with only event
  and group chats. Each mode made one page request.
- **148.05.3** Event invitations check the inviter, participants, pending
  invitations and new selections for blocks in both directions. The picker
  filters before paging. Sending rechecks the selection. Existing membership
  and occupied seats survive a later block. Community invitations and
  rosters respect blocks between the viewer and the other person
  (Backend 003fd12, Frontend c62098a9a).
- **148.05.3** Active members of the same chat see the author's name and
  photo without a profile link across a block. Quotes retain the name.
  When one leaves, the remaining reader sees the text without the blocked
  author's details. Base previously used the filtered preview for local
  history (5eef446). MyScoutee used the stored roster (ab93c95ab). Both
  now use the stored roster for this check (Base 3bcfc60, Template cee867f,
  Frontend c62098a9a).

- **148.05.3** Chat attachments and poll voters follow the same visibility
  rule in Go and local mode. Casting a vote preserves other people's
  stored votes, including hidden ones. Verified with three participants
  (Base cf4f964).

- **148.05.3** Chat previews and member pages hide the blocked pair from
  each other while keeping the stored roster and third-party view intact.
  Local event chats follow the Go roster rule from backend 03b7aad.
  The older Angular code from 150a33d29 replaced chat members with event
  attendees. Both paths now use the room roster for accepted members
  and event invitations for pending members. Targeted Go and Angular
  tests covered both block directions and paging (Base 5eef446,
  Backend c441b70, Frontend ab93c95ab).

- **148.05.3** Base checks the two profiles' private block lists before
  a request, a decision or a group invitation. A queued invitation that
  conflicts with a block stops before the permission write. Template
  and MyScoutee use the same check in Go and local mode (Base afbfaf3).
- **148.05.3** MyScoutee hides contact details and experiences in both
  directions and excludes blocked profiles from Home and invite candidates
  before paging. The parent membership query uses the indexed reverse
  lookup. Neither side's block list is part of the public profile.
- **148.05.3** A previous approval cannot reopen a blocked direct room.
  Go checks direct room access and header sync against both profiles.
  Local reads and message writes use the same rule. A two-person group
  remains a group. The owner's separate `blockedCount` comes from the
  profile and realtime counter paths in both apps (Base ed3d824).
- **148.05.3** Each account owns its block list independently of contacts,
  roles and attendance. Go and local mode retire direct access and pending
  invitations without closing shared groups. Unblocking preserves any
  reverse block. A new request starts a different direct conversation.
- **148.05.3** Both Chats headers show **Blocked** beside **Requests**
  using the existing profile counters. **Requests** is violet and
  **Blocked** is red. The private SmartList pages only
  the owner's cards on demand. The shared Invite members card shows
  **Unblock** without an eye or invite action. The Angular test opens the
  menu and removes the card without another list read (Base 87ab912).
- **148.05.3** The shared direct chat menu names the other person in
  the localized block confirmation. Confirming removes the SmartList
  row for the blocker and archives only their copy. The other person
  keeps an active room. Unblocking leaves the previous approval retired
  (Base a3a6cc8, Frontend f1785dc7a).
- **148.05.3** Live group messages use the history mapper for readers
  affected by a block. Both people can read the message and quote without
  seeing each other's reactions or receipts. Other members
  retain the original details. Base also filters typing, read updates and
  new message push notifications. Focused Go tests covered both directions
  and a third reader on open sockets (Base 6ac7813).
- **148.05.6** Go and local mode check the selected people against
  one another and existing members before sending invitations. Acceptance
  checks the current room again, including when a block took effect
  after the invitation. Existing members keep their shared history
  (Base 8aca2c5).

### Navigation and event popups

- **148.09.3** The shared dropdown reserves one pixel inside the scroll
  area for the first row's hover movement. Chrome confirmed the purple
  **Permissions & app icon** border stays visible in Lite and Advanced.
  The workspace dropdown also keeps its first row inside the scroll area.
- **148.09** Lite Home shows Rates and Chats. The Contacts shortcut is
  gone. Rates and Chats share the Activities menus with Events hidden in
  Lite. Chats starts in All and includes support conversations. Updated
  the Lite guide in local translations and the three MongoDB seeds.
  The Home header reserves space for the controls before they appear.
  The app installation item uses the setup action's existing palette.
- **148.09** The profile card retains its labelled Visibility menu.
  The Standard / Host only selector is gone from the header. Saving a
  visibility change preserves the existing type until 148.06.01.
  Checked both interface modes with the rendered Angular profile editor.
- **148.09.1** Initialized the Sub Events form after its computed permissions.
  A rendered Angular regression test reproduced the startup error, then
  verified the switch and Standard, Tournament and Speed meeting options
  (Frontend 1836c83be).
- **148.09.2** Verified the existing SmartList bar with delayed Members
  responses in headless Chrome at 390 and 1440 pixels. It appeared under
  the toolbar and cleared after completion, a 403 response or closing the
  popup. Chat header members came from the existing roster. Scrolling
  the event roster displayed the next six entries from memory within
  80 ms of the scroll, with no second roster request. The reported long
  pause was not reproduced. The invite picker showed progress on both
  the first and next network pages. No preloading change was retained.

## MSC-146

**146.01 · Coverage** This work replaced 143.19. It covered access and
consent, Lite and Advanced, discovery, events, messaging, booking, payments,
administration and shared services. Go was the server reference. The
[Lite checks](../frontend-sharing.md#msc-13906--dating-lite-on-go) and
[1.6.0 regressions](../releases/v1.6.0.md#verification) provided the starting
cases for success, failure, permission and retry paths. The linked reports
include performance measurements for affected workflows.

**146.03 · Offline tests and HTTP flows** The Go tests use isolated
dependencies. Application HTTP checks remain separate from unit coverage
and browser tests. Commit `75cf167c0` closed the HTTP work with Lite
discovery, random rooms and saved-card checkout.

### Go coverage

On 2026-12-31 all seven Go dashboards were refreshed. All seven passed
their quality gates with zero missed
lines or branches. The local profiles count Go statements. The Sonar
columns count executable lines and branch outcomes within each project’s
configured sources. Base includes test helpers in its local profile.

| Go project | Scanned revision | Local statements | Local branches | Sonar lines | Sonar branches |
| --- | --- | ---: | ---: | ---: | ---: |
| Base | `bc382a4` | 12,439/12,439 | 9,259/9,259 | 13,101/13,101 | 9,241/9,241 |
| Registry | `40d00d4` | 10,948/10,948 | 9,252/9,252 | 28,908/28,908 | 9,252/9,252 |
| 2FA | `19fc8f7` | 959/959 | 627/627 | 1,022/1,022 | 627/627 |
| Payment Simulator | `a33b6e7` | 2,400/2,400 | 1,285/1,285 | 2,836/2,836 | 1,285/1,285 |
| Backend (incremental) | `bb6adea` | 41,253/41,253 | 29,791/29,791 | 44,255/44,255 | 29,791/29,791 |
| Template | `ef533c6` | 76/76 | 34/34 | 76/76 | 34/34 |
| MCP | `26b26b9` | 401/401 | 327/327 | 423/423 | 327/327 |

Registry used the existing complete reports for the same commit. Base,
2FA, Payment Simulator, MCP and Template used fresh CI reports. The
[backend measurement](msc-146-go.md#incremental-verification-on-2026-12-31)
combines the unchanged sources from the December 29 run with fresh
measurements for all 39 changed Go source files.

### Frontend coverage

All four frontend projects passed their Sonar quality gates on 2026-12-31.
No lines or branches were missed. The shared projects combine Angular
and React coverage for common sources.

| Project | Sonar lines | Sonar branches | Coverage | Tests imported |
| --- | ---: | ---: | ---: | ---: |
| Components | 14,024/14,024 | 14,193/14,193 | 100% | 1,977 |
| Base frontend | 15,216/15,216 | 13,251/13,251 | 100% | 3,826 |
| Template frontend | 599/599 | 300/300 | 100% | 43 |
| MyScoutee Angular | 65,331/65,331 | 65,087/65,087 | 100% | 5,867 |

The [Angular and service worker report](../frontend-sharing.md#angular-coverage-verification-on-2026-12-31)
includes the 72 additional worker tests and the local V8 results.

[Why earlier approaches were set aside](archived-proposals.md#december-decisions)
