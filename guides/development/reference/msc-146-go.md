# MSC-146 · Backend Go coverage

## SonarQube verification

The [Backend Go dashboard](http://localhost:9000/dashboard?id=myscoutee-backend-go)
reported 100% combined coverage for `MSC-146` revision `2b72610` on 2026-12-29.
The shared dashboard calls its branch `main`. Analysis
`6df68df8-6ba0-429d-8eb5-a13c46c1c78e` passed the quality gate with zero new
issues. All 44,057 executable lines and 29,642 branch outcomes were covered.
SonarQube counted 1,288 tests and 3,908 subtests, with no failures or skips.

The final run included the root startup test in the scanner configuration and
made the two receipt replays explicit in the test. The standard Go CI script
reproduced the same coverage profile and branch counts as the earlier local
run. No production code, rules or coverage exclusions changed between runs.

## Local measurement

Local measurement on 2026-12-29 at `cc3c899` on `MSC-146`. 1288 top-level tests passed across 91 packages. 11 packages had no test files.

The Go CI scripts measured the entire backend module with default build tags. Only the report destination and failure logging were changed. Go statement counts come from the deduplicated coverage profile. The branch report counts observed outcomes, including short-circuit conditions.

| Scope | Statements covered | Branches covered |
| --- | ---: | ---: |
| Backend | 41077/41077 | 29642/29642 |
| common | 386/386 | 240/240 |
| domain/access | 164/164 | 122/122 |
| domain/accounts | 2172/2172 | 1384/1384 |
| domain/administration | 1147/1147 | 631/631 |
| domain/affinity | 3190/3190 | 1943/1943 |
| domain/assets | 2696/2696 | 2004/2004 |
| domain/campaigns | 417/417 | 284/284 |
| domain/chat | 838/838 | 574/574 |
| domain/community | 2691/2691 | 1989/1989 |
| domain/content | 1918/1918 | 1257/1257 |
| domain/email | 949/949 | 687/687 |
| domain/events | 11571/11571 | 8068/8068 |
| domain/feedback | 1246/1246 | 755/755 |
| domain/groups | 1024/1024 | 844/844 |
| domain/help | 181/181 | 114/114 |
| domain/integrations | 1363/1363 | 930/930 |
| domain/media | 86/86 | 74/74 |
| domain/notifications | 159/159 | 112/112 |
| domain/operator | 2132/2132 | 1662/1662 |
| domain/payments | 4901/4901 | 3739/3739 |
| domain/platform | 299/299 | 194/194 |
| domain/registry | 1333/1333 | 1957/1957 |
| internal/testdb | 30/30 | 6/6 |
| internal/testhttp | 7/7 | 4/4 |
| main.go | 177/177 | 68/68 |

The fixtures use the offline MongoDB driver and in-memory HTTP transports. They exercise command construction and handling of scripted replies. MongoDB query execution and live service behavior remain outside this measurement.

The CI instrumenter measures the boolean result of the community selection helper at the call site. A second local run also instrumented all three terms of its return expression. It recorded 1,907 of 1,907 outcomes in the affinity service, including both outcomes of each term. The module total above uses only the regular CI measurement.

## Local operation timings

These local checks used Go 1.26.2 on Linux amd64. The fixtures ran the Go
operations with scripted MongoDB replies and in-memory HTTP responses.
The registry client used temporary local files. The times exclude fixture
setup and network latency. Command counts include reads and writes.

Both variants used the same fixtures, inputs and Go dependencies. A temporary
Go overlay restored the earlier logic for each fix listed below. The fixed
code came from Backend `74c6b2a`. The local coverage revision `cc3c899` also
extracts the graph tie-break comparison. It leaves the measured operations
unchanged. Base Go was at `075174b`.

Each of six paired runs alternated which variant ran first. Both variants
used `GOMAXPROCS=1` with automatic garbage collection disabled.
The first of five batches warmed up the process. Each time below is the
median of the other 24 batch averages in microseconds per operation.
The registry case used eight calls per batch. Conversion used 20,000 calls,
roster validation used 15,000, slot selection used 200 and the rest used 80.

| Fix | Operation | Before (µs) | After (µs) | MongoDB commands before → after |
| --- | --- | ---: | ---: | ---: |
| `32e8409` | Affinity queue after five write conflicts | 96.16 | 96.11 | 10 → 10 |
| `d04e727` | EUR conversion for a finite amount | 2.04 | 2.03 | 0 → 0 |
| `7b6ee85` | Explore with only the followed-organizer filter | 78.98 | 78.22 | 6 → 5 |
| `cac4ec0` | Roster validation for a member and one invitation | 0.95 | 0.87 | 0 → 0 |
| `e4ecd49` | Invite two users with no resource managers | 224.41 | 203.84 | 9 → 8 |
| `bd3dd10` | Last seat taken during event checkout | 108.76 | 109.18 | 11 → 11 |
| `e6c454f` | Monthly report at the attempt limit | 34.41 | 1.50 | 2 → 0 |
| `6d945aa` | New claim while the status endpoint is unavailable | 1086.81 | 1037.31 | 0 → 0 |
| `d169563` | Presence report at the attempt limit | 27.77 | 1.09 | 2 → 0 |
| `d169563` | Reprocess unchanged presence data | 107.02 | 90.86 | 7 → 6 |
| `4da7710` | Past and upcoming slots in the list and calendar | 14.54 | 16.88 | 0 → 0 |
| `33abd95` | Ticket issuance after five collisions | 101.59 | 102.04 | 13 → 13 |
| `a84d0b6` | Read one active and one deleted tournament copy | 15.67 | 15.77 | 1 → 1 |

The followed-organizer query previously returned an unfiltered list. It now
checks the organizer and time boundary and returns the same page structure
as other filters. The slot case also changes which page contains an event
ending within the current millisecond. Both cases change the returned data.
These measurements describe local operation costs only.

A follow-up slot measurement used ten alternating pairs with seven measured
batches per process after warmup. At 0.5 ms past the reference instant, the
median rose from 13.47 to 15.27 µs for four page reads. The fixed version
returns the missing calendar occurrence. At 1.5 ms, where both versions
return the same number of occurrences, both medians were 15.49 µs.

## Local estimate after the Angular HTTP changes

For `a5080e3`, replace the 13 changed executable files in the `2b72610`
baseline with their focused Go statement profiles and branch counts. The
branch instrumenter used the same CI rules, scoped to the affected files.
Tests ran against offline fixtures. The three DTO files add no executable code.

| File | Statements covered | Branches covered |
| --- | ---: | ---: |
| operator_registry.go | 43/43 | 26/26 |
| operator_network.go | 68/68 | 54/54 |
| admin_help.go | 47/47 | 25/25 |
| share_tokens.go | 31/31 | 20/20 |
| assets.go | 206/206 | 107/107 |
| admin_affinity_graph.go | 36/36 | 18/18 |
| admin_affinity_graph.go | 266/266 | 130/130 |
| admin_affinity_graph_layout.go | 159/159 | 91/91 |
| integration_participant_claim.go | 52/52 | 24/24 |
| activity_event_lists.go | 673/673 | 456/456 |
| activities_events.go | 463/463 | 298/298 |
| event_checkout_basket.go | 318/318 | 202/202 |
| activities_event_tournament_groups.go | 46/46 | 28/28 |

The projected backend total is 41,237/41,237 statements and 29,772/29,772
branches. This estimate assumes unchanged files retain their baseline coverage.
The last full analysis remains the one above.

## MSC-153 · Product entry and group filters

On 2026-12-30 the affected Go packages were checked locally with offline
fixtures. The scope includes the earlier MSC-153 filter changes since
`a5080e3`. Statements use unique coverage blocks and branches use the CI
branch instrumenter restricted to the changed files. Files without
executable statements are omitted. No full Go or SonarQube run was made.

| File | Statements covered | Branches covered |
| --- | ---: | ---: |
| `domain/accounts/controller/user_page_filter_preferences.go` | 24/24 | 18/18 |
| `domain/accounts/dto/auth_dtos.go` | 17/17 | — |
| `domain/accounts/repository/community_group_profiles.go` | 57/57 | 40/40 |
| `domain/accounts/service/community_group_profiles.go` | 53/53 | 30/30 |
| `domain/accounts/service/home_game_cards.go` | 167/167 | 136/136 |
| `domain/accounts/service/organizer_following.go` | 117/117 | 86/86 |
| `domain/affinity/service/activity_rate_page.go` | 103/103 | 60/60 |
| `domain/content/controller/landing_content.go` | 78/78 | 42/42 |
| `domain/content/controller/landing_sitemap.go` | 35/35 | 20/20 |
| `domain/content/service/landing_page.go` | 64/64 | 48/48 |
| `domain/events/service/activity_event_lists.go` | 676/676 | 456/456 |
| `domain/groups/controller/community_groups.go` | 87/87 | 46/46 |
| `domain/groups/service/community_group_actions.go` | 194/194 | 218/218 |
| `domain/groups/service/community_group_admission.go` | 108/108 | 84/84 |
| `domain/groups/service/community_group_reads.go` | 245/245 | 181/181 |
| `domain/groups/service/community_group_save.go` | 63/63 | 60/60 |
| `domain/groups/service/community_groups.go` | 29/29 | 24/24 |
| `main.go` | 175/175 | 66/66 |
| **App `2be7ffe`** | **2292/2292** | **1615/1615** |
| `domain/platform/controller/deployment.go` | 104/104 | 137/137 |
| **Base `ef3a781`** | **104/104** | **137/137** |

### Tournament group participation

At `f56a4b1`, focused offline event detail, join, organizer visibility and
slot tests covered 307/307 statements and 218/218 branch outcomes in
`domain/events/service/activities_events.go`. The two-slot regression failed
before the fix. The group query now includes the same scoped owner ID as
the leaderboard while preserving legacy IDs and the existing query count.

### Scheduled occurrences and tournament rooms

At `bb6adea`, `TestSlotProjection` and `TestRefreshSlotParents` covered 96/96
statements and 62/62 branch outcomes in `domain/events/service/event_slot_read_model.go`.
The scheduler puts the same parent ID on tournament rooms and slots. The
offline Mongo command assertion first reproduced the parent-only filter,
then verified that the slot query excludes tournament rooms. Rows without
an explicit event type remain eligible. The query count is unchanged.

## Incremental verification on 2026-12-31

Sonar analysis `b4f85dfa-e1ba-4526-993e-d216a2b1eea0` for `bb6adea`
passed with 44,255/44,255 lines, 29,791/29,791 branch outcomes and no
open issues. The incremental profile covers 41,253/41,253 Go statements.

The December 29 native profile and branch XML from `cc3c899` supplied
only unchanged source files. A new offline run of the 23 packages with
source or test changes replaced test events for those packages. All 751
top-level tests passed. The native profile and the CI branch instrumenter
replaced measurements for the 39 changed production files, covering
4,430/4,430 statements and 2,918/2,918 outcomes. The remaining 36,823
statements, 26,873 outcomes and 548 top-level tests come from the earlier
run. Changes to dependencies could still affect unchanged files.
