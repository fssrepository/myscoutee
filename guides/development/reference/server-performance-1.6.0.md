# Server performance for MyScoutee 1.6.0

In the [December 20 full-product rerun](#msc-139-full-product-rerun),
Rust served 1.3% more requests per second than Go on the monolith and
4.2% more with eight services. Go used less memory in both deployments.
The eight-service ranking flipped from the earlier comparison.
The [build and startup measurements](#build-and-startup-times) separate
the cost of producing the images from the wait for healthy services.
The [Docker image sizes](#docker-image-sizes) compare the monolith with
the application images for each KVM deployment.

## Initial comparison with Java 1.5.2

On five public reads, the Go and Rust monoliths served 11.9 and 12.7 times
as many requests per second as Java 1.5.2. Rust had the highest backend
throughput, 6.4% above Go. Go used the least memory in both products.

Help had the highest p95 latency on the Java backend. On both native
backends, the demo profile selector took the longest at p95. On Template the two
native servers were effectively tied. Both served 44% more requests
per second than Java 1.5.2. The two Java versions' throughput ranges
overlapped in both products.

The [KVM results](#kvm-microservices) cover all eight Backend services and
four Template services. The same five requests used eight clients on KVM
and sixteen on the monolith. The comparisons below are within each deployment.

See the [MSC-134 measurements](#msc-134-server-measurements) for follow-up
results, the [HTTP server decision](#http-server-decision) and the
[updated KVM tables](#kvm-measurements-after-the-fixes). The
[Rust memory and throughput analysis](#rust-memory-and-throughput)
compares the monolith with the eight services on KVM. The
[code comparison](#msc-13436-rust-code-changes) separates first starts
from restarts. See [backend list latency](#msc-136-backend-list-latency)
for the MSC-136 comparison. The [seven-language Template comparison](#msc-138-template-server-comparison)
includes Python, Node.js, ASP.NET Core and PHP on both deployments.
The [build and startup timings](#build-and-startup-times) show how long
each deployment took to become ready for testing.

## Monolith public reads

| Product | Server | Req/s | Mean ms | p50 ms | p95 ms | p99 ms | RSS MiB | Peak MiB | Peak cores |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend | Java 1.5.2 | 143 | 107.53 | 38.55 | 436.83 | 563.40 | 1619.1 | 1873.8 | 8.85 |
| Backend | Java 1.6.0 | 151 | 102.37 | 33.00 | 420.01 | 546.41 | 1722.6 | 2109.8 | 9.74 |
| Backend | Go 1.6.0 | 1,708 | 7.99 | 4.33 | 25.00 | 30.87 | 63.5 | 69.2 | 2.83 |
| Backend | Rust 1.6.0 | 1,817 | 7.48 | 4.09 | 23.22 | 28.32 | 127.9 | 128.0 | 2.04 |
| Template | Java 1.5.2 | 2,340 | 5.45 | 4.72 | 9.77 | 15.32 | 700.0 | 736.1 | 6.06 |
| Template | Java 1.6.0 | 2,289 | 5.57 | 4.79 | 10.03 | 15.42 | 696.5 | 746.4 | 6.02 |
| Template | Go 1.6.0 | 3,380 | 3.59 | 2.83 | 7.42 | 12.59 | 27.3 | 28.4 | 2.08 |
| Template | Rust 1.6.0 | 3,381 | 3.60 | 2.80 | 7.74 | 12.79 | 35.2 | 35.4 | 1.40 |

Each row uses three trials. The table shows the median of each trial statistic,
including the trial median RSS. The two peak columns use the highest sampled
value across all three trials. The 549,350 timed requests returned HTTP 200.
The five JSON responses matched the Java 1.5.2 control within each product
before the timed runs.

### Latency by endpoint

Each value is the median of the three per-endpoint p95 latencies in milliseconds.

| Product | Server | Help | Privacy | Terms | Eligibility | Demo selector |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Backend | Java 1.5.2 | 563.40 | 55.59 | 55.29 | 58.13 | 152.33 |
| Backend | Java 1.6.0 | 546.41 | 50.24 | 56.45 | 55.34 | 147.13 |
| Backend | Go 1.6.0 | 8.31 | 7.33 | 6.98 | 7.83 | 30.84 |
| Backend | Rust 1.6.0 | 6.90 | 6.81 | 6.35 | 7.25 | 28.32 |
| Template | Java 1.5.2 | 7.13 | 7.22 | 6.98 | 7.05 | 12.23 |
| Template | Java 1.6.0 | 7.68 | 7.68 | 8.04 | 7.65 | 12.74 |
| Template | Go 1.6.0 | 4.65 | 4.54 | 4.50 | 5.55 | 10.29 |
| Template | Rust 1.6.0 | 4.58 | 4.45 | 4.38 | 5.72 | 10.93 |

### Why the backend and template differ

Every client repeated the same five GET requests in the order below. The
table gives response body sizes in bytes from the Java 1.5.2 controls.
Java 1.6.0 and Rust returned the same sizes. Go added one trailing newline
per response. The two products have different fixtures.

| Path | Backend | Template |
| --- | ---: | ---: |
| `/help/active?lang=en` | 30,935 | 1,625 |
| `/privacy/active?lang=hu` | 12,959 | 2,353 |
| `/terms/active?lang=en` | 6,997 | 2,009 |
| `/auth/eligibility?latitude=47.50&longitude=19.03` | 112 | 112 |
| `/auth/demo-users?limit=8` | 3,288 | 793 |
| Total per cycle | 54,291 | 6,892 |

The Java backend's help p95 was 563.40 ms on 1.5.2, compared with 7.13 ms
on Template. In both Java versions, `HelpCenterService.activeState` loads
all revisions in the requested group for help, then selects the active
English revision in Java. With no group specified, 1,210 revisions in the
[backend fixture](../../../server/docker/conf/mongodb/e2e_db/helpCenterRevisions.json)
and 38 in Template match the group filter. Go and Rust also filter by
document type, language and active flag in MongoDB, sort by descending
version and request one result. These differences likely contribute to the
gap. The timings include all request handling and do not isolate database
time. The ratios above apply to this request mix, including the query
differences.

### Monolith scope and method

- One Ubuntu 22.04 host with an Intel Core i5-1335U, 12 logical CPUs and
  15.3 GiB RAM ran Docker 29.10.1 and the Node.js 24.22.1 client. Each stack
  ran alone with fresh product fixtures, the same supporting images and no
  Docker CPU or memory quota. Go reported GOMAXPROCS 12 and Tokio 12 workers.
  Both backend JVMs used `-Xms512m -Xmx2g`. Both template JVMs used default
  heap sizing.
- The [public read scenario](../../../tests/e2e/stress/backend/scenarios/server-public-reads.json)
  used 16 concurrent clients. Each cycled through help, privacy, terms,
  country eligibility and the demo profile selector. Requests went directly
  to port 8080 through a loopback port mapping. Client work and the database
  shared the host with the server. These results cover this workload only.
  They exclude browser startup, nginx, TLS, writes and the KVM services.
- Each stack warmed up for 15 seconds before three 12-second trials.
  The runner measured HTTP latency and throughput. A host sampler read
  `VmRSS` and CPU time from the server process under `/proc` every 250 ms
  while each trial ran. RSS includes resident JVM or native runtime memory.
  Peak cores is the largest interval CPU time divided by elapsed time.
- The baseline used the original Java 1.5.2 images. The backend and template
  server source revisions were `af7cc3b` and `8bd7cb8`. The 1.6.0 Git tree IDs
  were `0076ed9ee68f` for the backend server, `7ec1877e2cec` for the
  template server and `8272c82ff08d` for Base.

### Monolith trial details

| Product | Server | Local image ID | Trial 1 req/s | Trial 2 req/s | Trial 3 req/s | Requests |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Backend | Java 1.5.2 | `640380cb5760` | 143 | 141 | 183 | 5,765 |
| Backend | Java 1.6.0 | `9bdb0fd2dc32` | 140 | 151 | 181 | 5,780 |
| Backend | Go 1.6.0 | `be15af3c9feb` | 1,676 | 1,708 | 1,770 | 62,055 |
| Backend | Rust 1.6.0 | `3ede25b726b8` | 1,768 | 1,840 | 1,817 | 65,290 |
| Template | Java 1.5.2 | `904f27412e5f` | 2,227 | 2,354 | 2,340 | 83,250 |
| Template | Java 1.6.0 | `b450bd632abf` | 2,241 | 2,386 | 2,289 | 83,150 |
| Template | Go 1.6.0 | `5c5b9f0cf3d4` | 3,434 | 3,378 | 3,380 | 122,455 |
| Template | Rust 1.6.0 | `83e48dcef4a8` | 3,359 | 3,382 | 3,381 | 121,605 |

### Running the same client

Use a fresh, isolated E2E stack with its own seeded database. Set
`E2E_STRESS_BASE_URL` to the server's HTTP loopback address without an
`/api` prefix. Run the backend repository's client for both products.

```sh
export E2E_STRESS_MODE=contract E2E_SKIP_E2E_RESET=true
client=tests/e2e/stress/backend/run.mjs
node "$client" --scenario server-public-reads --users 16 --duration-ms 15000
for trial in 1 2 3; do
  node "$client" --scenario server-public-reads --users 16 --duration-ms 12000 --record
done
```

## KVM microservices

The KVM comparison used the same five requests in the same order as the
monolith. Each product used Java 1.6.0 as its control. The JSON from
each of the five checks matched across languages within that product.
All 70,265 timed requests returned HTTP 200.

| Product | Server | Req/s | Mean ms | p50 ms | p95 ms | p99 ms | RSS MiB | Peak MiB | Peak cores |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend | Java 1.6.0 | 52 | 150.65 | 40.64 | 672.17 | 911.80 | 2896.1 | 2951.0 | 3.28 |
| Backend | Go 1.6.0 | 767 | 9.28 | 4.62 | 33.45 | 45.88 | 697.9 | 707.1 | 1.27 |
| Backend | Rust 1.6.0 | 798 | 8.86 | 4.49 | 31.49 | 42.00 | 519.8 | 522.1 | 1.12 |
| Template | Java 1.6.0 | 101 | 77.00 | 15.31 | 383.80 | 472.15 | 1130.3 | 1153.7 | 2.15 |
| Template | Go 1.6.0 | 115 | 67.41 | 8.74 | 346.02 | 410.23 | 88.9 | 89.2 | 0.24 |
| Template | Rust 1.6.0 | 111 | 70.33 | 8.55 | 364.01 | 441.36 | 87.1 | 87.1 | 0.16 |

Each run used a single KVM guest with four virtual CPUs. The backend had
8 GiB of RAM and eight application services. Template had 6 GiB and four
application services. The same service limits applied across languages.
The CPU limit was two cores per service. Identity and community each had
a 1,024 MiB memory limit and help had 512 MiB. The other services each
had 768 MiB. Each language used the same guest and persistent data for
that product. The demo selector response was 3,577 bytes on Backend and
788 bytes on Template under Java, compared with 3,288 and 793 bytes on
the isolated monolith fixtures. Each rollout passed its public and session
checks. Application containers were ready before and after each series
with unchanged container IDs and zero restarts.

Memory is the sum of the application processes' resident set sizes sampled
every 250 ms inside the guest. Shared memory can count more than once.
The CPU column uses the highest sampled sum of process CPU time divided
by elapsed time. These numbers exclude the database, gateway, other
supporting services and the VM itself.

The functional checks went through the normal gateway. Its request policy
allows 30 requests per second per client, with a burst of 120. An initial
Java warmup hit HTTP 429 and was discarded. The policy stayed enabled.
For the timed runs the same host client used a single SSH connection and
two loopback forwards to the Kubernetes services' application ports.
The help service handled the three document requests and contacted
identity for authorization. The identity service handled the other two.
This measures application throughput with SSH and inter-service calls.

Use the same scenario with absolute URLs to the two forwards, eight
clients, a 15 second warmup and three 12 second trials. Eight clients
fit the limit on concurrent remote calls. Compare rows within a product
and deployment. The monolith used 16 clients and a direct connection on
the host.

The native runs used Base tree `7d87e7e76922`, server trees `0ae8fc343a20`
and `7ec1877e2cec` for Backend and Template, and microservices tree
`087e2824c986`. These measurements precede the final notification and
account cleanup wiring. Neither operation was part of the five public reads.

### KVM p95 latency by endpoint in milliseconds

| Product | Server | Help | Privacy | Terms | Eligibility | Demo selector |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Backend | Java 1.6.0 | 911.80 | 190.05 | 167.04 | 21.06 | 89.36 |
| Backend | Go 1.6.0 | 8.85 | 8.73 | 8.14 | 9.33 | 45.88 |
| Backend | Rust 1.6.0 | 8.10 | 7.79 | 7.66 | 8.18 | 42.00 |
| Template | Java 1.6.0 | 25.32 | 23.25 | 24.94 | 46.03 | 472.15 |
| Template | Go 1.6.0 | 20.60 | 21.75 | 19.54 | 46.87 | 410.23 |
| Template | Rust 1.6.0 | 20.75 | 21.41 | 22.96 | 47.70 | 441.36 |

### KVM trials

| Product | Server | Trial 1 req/s | Trial 2 req/s | Trial 3 req/s | Requests |
| --- | --- | ---: | ---: | ---: | ---: |
| Backend | Java 1.6.0 | 50 | 52 | 52 | 1,950 |
| Backend | Go 1.6.0 | 785 | 767 | 751 | 27,715 |
| Backend | Rust 1.6.0 | 760 | 824 | 798 | 28,655 |
| Template | Java 1.6.0 | 101 | 102 | 91 | 3,600 |
| Template | Go 1.6.0 | 120 | 115 | 114 | 4,275 |
| Template | Rust 1.6.0 | 111 | 111 | 112 | 4,070 |

### KVM memory by service

These are medians of the three per-service median RSS values in MiB.
The overall figures above use simultaneous samples, so adding the
individual medians may give a different result.

| Product | Service | Java | Go | Rust |
| --- | --- | ---: | ---: | ---: |
| Backend | affinity | 386.9 | 125.8 | 74.4 |
| Backend | assets | 280.2 | 23.1 | 25.0 |
| Backend | communication | 468.6 | 131.1 | 80.6 |
| Backend | community | 391.8 | 121.1 | 82.7 |
| Backend | help | 444.5 | 20.2 | 16.1 |
| Backend | identity | 408.5 | 70.1 | 90.5 |
| Backend | network | 253.0 | 107.9 | 73.7 |
| Backend | payments | 262.9 | 98.7 | 76.8 |
| Template | communication | 290.6 | 24.9 | 24.2 |
| Template | help | 262.9 | 19.4 | 15.6 |
| Template | identity | 334.3 | 25.0 | 27.8 |
| Template | media | 242.5 | 19.6 | 19.5 |

## MSC-134 server measurements

The tables above preserve the 1.6.0 baseline. On 19 December 2026 we
measured the MSC-134 development branch in the 1.6.0 lab configuration.
These results describe a development build.

### HTTP server decision

Keep **Go net/http** and **Rust Axum** in Backend and Template. The
question was whether replacing either HTTP layer would give users a
repeatable improvement large enough to maintain a second implementation.

| Alternative | What we measured | Decision |
| --- | --- | --- |
| Direct fasthttp | Five database-backed reads. Median throughput rose 4.9% on Backend and 3.0% on Template. The repeated Backend series changed direction. | Keep net/http. The 23.1% gain on recorded responses did not carry over to application traffic. |
| fasthttp adapter | Throughput changed by +0.7% and −2.9%. The existing WebSocket handshake stalled and request cancellation was delayed. | Reject this integration. The native WebSocket echo succeeded. |
| Direct Hyper | Five in-memory routes with the usual response headers. Throughput rose 6.1%, p95 stayed at 0.25 ms and warm RSS fell 1.66 MiB. Axum led by 4.9% without those five headers. | Keep Axum. No database-backed comparison with direct Hyper was made. |

Axum 0.8.9 already uses Hyper 1.13.1. The Rust comparison held the Hyper
version fixed. Bypassing Axum would require handling routing, parameter
validation, JSON errors, uploads and WebSocket upgrades elsewhere. Both
paths could share business logic and database access. The experiments
left no alternate listener, switch or dependency in either product.

### Test conditions

The main monolith runs used Backend `5d5115752`, server `70601f0`, Template
`45c3c94`, template server `9390d58` and Base `e6d4c13`. The Base test
additions in `f74b620` left the measured server code unchanged. The two
products used their own fresh E2E fixtures. Each of the five decoded responses
matched the Java 1.5.2 control for that product. All measured requests
returned HTTP 200. No trial overlapped another profile or an npm build.

The [same client](../../../tests/e2e/stress/backend/scenarios/server-public-reads.json)
cycled through help, privacy, terms, eligibility and demo users. It ran
16 concurrent clients on the monolith and eight on KVM. After 15 seconds
of warmup, it ran three 12-second trials per implementation. The tables
show the median of each trial statistic and the sum of request counts.
Mean cores are application CPU seconds divided by elapsed time. RSS is
the median resident memory sampled every 250 ms. Measurements exclude
the database, cache, proxy and client processes.

The host had 12 logical CPUs. Monoliths had no Docker CPU or memory quota.
Go and Tokio each used 12 workers. Before each series we recorded free
memory, CPU use and disk activity. This was a shared development machine.

### Monolith measurements after the fixes

| Product and server | Req/s | p50 ms | p95 ms | p99 ms | RSS MiB | Mean cores | Requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend Java | 612 | 16.62 | 67.16 | 101.35 | 893.43 | 4.61 | 28,355 |
| Backend Go | 1,720 | 4.37 | 24.44 | 30.66 | 60.84 | 1.93 | 56,680 |
| Backend Rust | 1,792 | 4.18 | 23.02 | 28.60 | 132.72 | 1.40 | 65,035 |
| Template Java | 2,367 | 4.48 | 10.45 | 15.19 | 699.26 | 2.27 | 84,375 |
| Template Go | 3,100 | 3.15 | 8.35 | 13.74 | 27.32 | 1.52 | 109,875 |
| Template Rust | 3,196 | 3.01 | 8.25 | 13.28 | 35.07 | 1.04 | 115,925 |

Endpoint p95 in milliseconds

| Product and server | Help | Privacy | Terms | Eligibility | Demo selector |
| --- | ---: | ---: | ---: | ---: | ---: |
| Backend Java | 34.66 | 32.20 | 29.87 | 32.38 | 101.29 |
| Backend Go | 8.18 | 7.73 | 7.27 | 8.70 | 30.66 |
| Backend Rust | 7.72 | 7.12 | 6.87 | 7.65 | 28.59 |
| Template Java | 7.15 | 7.09 | 7.18 | 8.11 | 13.85 |
| Template Go | 5.74 | 5.59 | 5.54 | 7.02 | 11.70 |
| Template Rust | 5.03 | 4.97 | 4.86 | 6.28 | 11.43 |

On Backend, Java now queries active help revisions by group, type and
language. The help p95 fell from 546.41 ms in the original Java 1.6.0
run to 34.66 ms. The demo selector had the highest remaining p95.
The Java trials delivered 461, 612 and 1,278 requests/s. The change
is substantial but the spread limits the precision of the estimate.
Go delivered 1,741, 1,720 and 1,248 requests/s. The separate paired
tests below repeat Go measurements with both HTTP libraries.

### Native monolith memory

All quantities below are MiB. The first reading followed startup and
response validation. The warm reading followed 15 seconds of requests.
Anonymous and file pages classify memory by backing. Private and shared
pages classify the same memory by sharing. Linux reports the two sets of
counters separately and their totals can differ slightly.

| Product and server | First RSS | First file | Warm RSS | Warm anonymous | Warm file | Warm private | Warm shared |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend Go | 55.45 | 22.51 | 57.17 | 34.34 | 22.83 | 57.25 | 0.00 |
| Backend Rust | 131.44 | 40.27 | 132.46 | 92.20 | 40.27 | 131.39 | 1.07 |
| Template Go | 25.71 | 14.45 | 26.66 | 11.92 | 14.74 | 26.65 | 0.00 |
| Template Rust | 27.97 | 21.56 | 34.26 | 12.70 | 21.56 | 33.23 | 1.02 |

The Backend Rust process used 75.29 MiB more resident memory than Go
after warmup. File-backed pages accounted for 17.44 MiB of the gap and
anonymous memory for 57.86 MiB. Template showed a 7.60 MiB gap.

Separate diagnostic builds sampled the allocator during startup.
Rust used glibc's `mallinfo2` and Go used `runtime.ReadMemStats`.
The table uses MiB. The instrumented and stock processes have different
memory layouts. These numbers cannot be subtracted from the stock RSS.

| Rust startup point | Backend RSS | Allocated | Free in arenas | Template RSS | Allocated | Free in arenas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Runtime | 8.23 | 0.13 | 1.55 | 7.19 | 0.13 | 1.55 |
| Database handles opened | 12.65 | 0.16 | 1.52 | 10.84 | 0.16 | 1.52 |
| Before integration workers | 38.17 | 0.59 | 11.78 | 16.89 | 0.34 | 1.73 |
| Before translation catalogs | 39.77 | 0.72 | 11.65 | 19.38 | 0.41 | 1.79 |
| Catalogs loaded | 46.38 | 8.60 | 7.25 | 23.86 | 1.27 | 2.32 |
| Router ready | 47.64 | 9.13 | 6.72 | 24.50 | 1.40 | 2.19 |
| Last running sample | 108.80 | 12.42 | 54.22 | 38.35 | 4.65 | 7.23 |

The Backend translation stage added about 7.9 MiB of live Rust
allocations. The catalog contained 37,152 records versus 3,676 for
Template. Workers and pools initialized concurrently. Each row describes
the whole process at that point.

The largest Rust RSS increase occurred between router setup and the
first running sample. Backend RSS rose 57.38 MiB while allocated bytes
rose 4.04 MiB and free space in allocator arenas grew 43.69 MiB. The
final sample included 54.22 MiB free in the arenas. These timings suggest
that the allocator retained space from short-lived allocations. Only
some of that space may be resident. The samples cannot identify which
tasks allocated it or how much the OS could reclaim.

The Go diagnostic reported 12.68 MiB of allocated heap and 3.87 MiB of
idle heap still held at the first sample. Template reported 2.92 and
0.48 MiB. Go and glibc count memory differently. Neither counter measures
exact object liveness. No pool or cache limits changed.

### Direct Go listeners with application data

The paired Go test ran separately from the main monolith series. Each
pair used the same application process, database, caches,
service functions and JSON encoder for both listeners. The regular server
used its existing routers and middleware. The experimental listener used
native fasthttp request and response types, a five-path switch and the
same five response headers. It did not build a net/http request. The
five anonymous GETs do not exercise mobile version negotiation, login,
WebSocket, uploads or authenticated routes. The two ports returned
identical body bytes and application headers before measurement.

Each listener warmed up separately for 15 seconds. Only one received
traffic at any time. We alternated four pairs per series with 16 clients
and 12 seconds per sample. A and B below stand for net/http and direct
fasthttp. The order was AB BA BA AB, then BA AB AB BA on a fresh backend
fixture. The repeat reverses the order because the last two net/http
samples of the first series were particularly slow. All trials are included.
The two listeners share the process RSS. Allocation counts include
concurrent background activities.

| Product and listener | Req/s | p50 ms | p95 ms | p99 ms | Cores | Process MiB | Allocs/req | Bytes/req | Requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend net/http | 1,484 | 5.12 | 28.54 | 36.83 | 1.93 | 63.31 | 3,609.41 | 313,748.32 | 138,965 |
| Backend fasthttp | 1,557 | 4.73 | 27.14 | 37.89 | 1.85 | 63.98 | 3,571.22 | 308,768.18 | 146,580 |
| Template net/http | 3,071 | 3.17 | 8.35 | 14.31 | 1.54 | 29.17 | 501.36 | 41,657.62 | 140,070 |
| Template fasthttp | 3,162 | 3.05 | 8.15 | 13.98 | 1.39 | 29.29 | 463.84 | 36,839.40 | 146,620 |

| Product | Pair | net/http req/s | fasthttp req/s | Relative change |
| --- | ---: | ---: | ---: | ---: |
| Backend | 1 | 1,499 | 1,565 | +4.4% |
| Backend | 2 | 1,542 | 1,548 | +0.4% |
| Backend | 3 | 1,202 | 1,574 | +31.0% |
| Backend | 4 | 1,227 | 1,621 | +32.1% |
| Backend repeat | 1 | 1,618 | 1,516 | -6.3% |
| Backend repeat | 2 | 1,470 | 1,615 | +9.9% |
| Backend repeat | 3 | 1,557 | 1,312 | -15.7% |
| Backend repeat | 4 | 1,416 | 1,425 | +0.7% |
| Template | 1 | 3,086 | 3,180 | +3.1% |
| Template | 2 | 3,085 | 3,239 | +5.0% |
| Template | 3 | 3,057 | 3,145 | +2.9% |
| Template | 4 | 2,426 | 2,638 | +8.8% |

The first backend series favored fasthttp by 15.1%. In the reversed
sequence fasthttp was 2.8% slower. Pooling the eight trials for each
engine yields a 4.9% higher median request rate
for fasthttp. The template difference was 3.0%. Both products saved
about 38 allocations and 4.8 KiB per request. Much of the gain in the
synthetic HTTP test disappears when the same code must query MongoDB
and generate JSON. The samples do not demonstrate a repeatable 20%
application speedup. Keep the existing application listeners.

### HTTP in isolation

| Stage and server | Req/s | p50 ms | p95 ms | p99 ms | Cores | Idle MiB | Warm MiB | Private MiB | Shared MiB | Allocs/req | Bytes/req |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| raw net/http | 67,749 | 0.18 | 0.56 | 1.06 | 4.91 | 6.40 | 14.70 | 14.70 | 0.00 | 19.99 | 2,272.42 |
| raw fasthttp | 107,821 | 0.14 | 0.25 | 0.54 | 3.58 | 6.37 | 8.11 | 8.11 | 0.00 | 0.00 | 0.02 |
| raw adapter | 95,552 | 0.15 | 0.34 | 0.59 | 4.36 | 6.38 | 14.34 | 14.34 | 0.00 | 20.02 | 2,461.12 |
| raw Hyper | 128,332 | 0.11 | 0.26 | 0.39 | 2.30 | 3.13 | 3.81 | 1.79 | 2.02 | — | — |
| raw Axum | 123,336 | 0.11 | 0.26 | 0.41 | 2.62 | 3.26 | 4.63 | 2.64 | 2.00 | — | — |
| routes net/http | 109,749 | 0.11 | 0.35 | 0.64 | 4.75 | 6.55 | 14.79 | 14.78 | 0.00 | 19.80 | 2,276.55 |
| routes fasthttp | 135,103 | 0.11 | 0.20 | 0.44 | 3.46 | 6.40 | 8.47 | 8.47 | 0.00 | 0.00 | 0.23 |
| routes adapter | 90,660 | 0.16 | 0.37 | 0.66 | 4.38 | 6.71 | 14.41 | 14.41 | 0.00 | 20.02 | 2,445.13 |
| routes Hyper | 128,944 | 0.11 | 0.26 | 0.41 | 2.20 | 3.19 | 3.80 | 1.83 | 1.97 | — | — |
| routes Axum | 135,237 | 0.10 | 0.24 | 0.39 | 2.52 | 3.31 | 4.66 | 2.63 | 2.03 | — | — |
| headers net/http | 103,960 | 0.12 | 0.37 | 0.69 | 4.76 | 6.64 | 14.19 | 14.19 | 0.00 | 24.82 | 2,440.95 |
| headers fasthttp | 118,087 | 0.12 | 0.23 | 0.50 | 3.41 | 6.36 | 8.66 | 8.66 | 0.00 | 0.00 | 0.39 |
| headers adapter | 93,928 | 0.15 | 0.35 | 0.62 | 4.40 | 6.50 | 14.53 | 14.52 | 0.00 | 25.02 | 2,540.39 |
| headers Hyper | 134,142 | 0.10 | 0.25 | 0.39 | 2.26 | 3.25 | 3.84 | 1.84 | 2.00 | — | — |
| headers Axum | 126,436 | 0.11 | 0.25 | 0.42 | 2.62 | 3.28 | 5.50 | 3.44 | 2.06 | — | — |

Each engine served the same recorded JSON. The raw case returned only
the large help response. The routes and headers cases used all five
paths. Both sent the JSON content type. The headers case also set the
five response headers used on the measured application endpoints
(`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
`Permissions-Policy` and `Cache-Control`). The live application runs
kept all five enabled. Compare implementations within a stage.

We used 16 persistent HTTP/1.1 connections, 12 Go or Tokio workers,
three seconds of warmup and three four-second trials. All status codes and
lengths matched. Memory readings are just before and after warmup. The
Go allocation columns use process-wide counter differences. Figures below
0.005 round to zero. Rust allocation counts were not instrumented.

With five routes and precomputed bodies, native fasthttp handled 23.1%
more requests than net/http. Adding headers reduced the difference to
13.6%. With headers, Axum used 1.66 MiB more warm RSS than Hyper and
both had a p95 of 0.25 ms. The isolated difference
is small relative to the 75.29 MiB gap between full Backend processes.
The two tests have different workloads and cannot apportion that gap
to individual libraries.

### Application handler under two Go listeners

| Product and listener | Req/s | p50 ms | p95 ms | p99 ms | RSS MiB | Mean cores | Requests | Allocs/req | Bytes/req |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend net/http | 1,630 | 4.67 | 25.75 | 32.64 | 60.86 | 1.95 | 60,205 | 3,622.84 | 315,259.49 |
| Backend adapter | 1,642 | 4.56 | 25.71 | 32.01 | 63.36 | 1.96 | 59,310 | 3,606.34 | 318,510.00 |
| Template net/http | 3,225 | 3.01 | 7.96 | 13.36 | 28.91 | 1.58 | 116,235 | 500.65 | 41,690.42 |
| Template adapter | 3,130 | 3.15 | 8.14 | 13.16 | 29.41 | 1.60 | 111,765 | 499.70 | 47,770.04 |

This separate comparison ran the complete net/http handler through
fasthttpadaptor. Backend throughput changed by +0.7% and Template by
−2.9%. On Template, the first preflight included a pending deletion.
All six measured trials returned the same two-profile response size.
The direct comparison above used clean data throughout.

### WebSocket and HTTP behavior on Go

The comparison used Go 1.26.2, `net/http`, `fasthttp` 1.83.0 and
`coder/websocket` 1.8.16, the library used by the chat handler. All cases
ran locally. The HTTP handler sent two cookies, echoed a request header,
flushed the first line of a two-part response and delayed the second line
by 250 ms. Both listeners preserved the headers and flushed the first line
early. Both terminated an incomplete request after the configured one
second read timeout. The standard listener closed the connection and the
adapter returned HTTP 400. On client disconnect the standard handler saw
its context cancelled. The adapted handler was still waiting after 750 ms.

| WebSocket server | First response | Echo |
| --- | --- | --- |
| `net/http` and the chat library | HTTP 101 | Passed |
| `fasthttpadaptor` and the chat library | Zero bytes written | Timed out |
| Direct `fasthttp/websocket` 1.5.12 | HTTP 101 | Passed |
| Adapter with an explicit 101 write in the test | HTTP 101 | Passed |

The same client sent the same message in all four cases. The chat
library calls `WriteHeader(101)` and then `Hijack()`. In the tested
adapter, `Hijack()` suppresses the normal response and copies the
buffered body without serializing those headers. The server waited
for a frame while the client waited for HTTP 101. Explicitly writing
that response isolated the failure. No workaround or alternative
listener was added to the application. Keep `net/http` for the existing
handlers.

### KVM measurements after the fixes

| Product and server | Req/s | p50 ms | p95 ms | p99 ms | RSS MiB | Mean cores | Requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Backend Java | 239 | 20.51 | 96.19 | 125.00 | 2,690.62 | 2.73 | 8,635 |
| Backend Go | 723 | 4.90 | 35.84 | 48.56 | 626.57 | 1.02 | 26,600 |
| Backend Rust | 835 | 4.24 | 29.66 | 39.73 | 524.90 | 0.87 | 30,155 |
| Template Java | 105 | 14.49 | 365.06 | 462.26 | 1,157.32 | 0.71 | 3,845 |
| Template Go | 115 | 9.01 | 347.95 | 412.98 | 89.25 | 0.09 | 4,215 |
| Template Rust | 117 | 8.98 | 348.89 | 416.47 | 90.03 | 0.07 | 4,265 |

Endpoint p95 in milliseconds

| Product and server | Help | Privacy | Terms | Eligibility | Demo selector |
| --- | ---: | ---: | ---: | ---: | ---: |
| Backend Java | 36.65 | 34.03 | 33.05 | 25.59 | 125.00 |
| Backend Go | 9.47 | 8.99 | 8.67 | 9.69 | 48.56 |
| Backend Rust | 7.68 | 7.21 | 7.23 | 8.04 | 39.62 |
| Template Java | 21.16 | 22.45 | 22.15 | 49.65 | 462.26 |
| Template Go | 16.66 | 16.60 | 19.37 | 45.32 | 412.98 |
| Template Rust | 18.29 | 19.59 | 17.93 | 42.98 | 416.47 |

The tests used the [same KVM setup](#kvm-microservices). Each product
used its existing lab data. The decoded responses for the five paths
matched across Java, Go and Rust within each product. The timed client
used the help and identity services via SSH. The public, session and
device checks went through the gateway. All application containers
remained ready with unchanged IDs and zero restarts throughout each
timed series.

The KVM runs used Base `4d67a16`, backend server `eaf2849`,
template server `2dee3aa` and microservices `79c664d`. Each product
used its own image locks. The native KVM images include the account
owner fix made after the main monolith series.

On Backend the three Java trials delivered 183, 239 and 293 requests/s.
The host showed swap activity during this series, particularly while
Java warmed up. The machine was shared and the Java throughput was
still rising. Treat the median as a short-run result. The corresponding
Go rates were 771, 723 and 714. Rust delivered 829, 835 and 842.

### KVM memory after the fixes

Each value is the median of three per-trial median process RSS readings
in MiB. Shared pages may appear in more than one process. Summing
independent medians can differ from the median of the process totals.
The readings include the runtime, application caches and workers of
each service. They do not measure the HTTP library in isolation.

| Product and service | Java | Go | Rust |
| --- | ---: | ---: | ---: |
| Backend affinity | 344.46 | 83.96 | 77.40 |
| Backend assets | 274.62 | 23.24 | 25.57 |
| Backend communication | 463.91 | 105.94 | 85.26 |
| Backend community | 390.54 | 127.31 | 85.20 |
| Backend help | 278.29 | 20.13 | 16.11 |
| Backend identity | 421.97 | 69.11 | 88.50 |
| Backend network | 250.69 | 114.92 | 68.49 |
| Backend payments | 262.04 | 82.38 | 78.38 |
| Template communication | 298.54 | 23.65 | 25.78 |
| Template help | 266.34 | 19.73 | 15.57 |
| Template identity | 344.40 | 25.42 | 28.73 |
| Template media | 248.04 | 20.45 | 19.95 |

On Backend, the eight Rust processes together used about 102 MiB
less RSS than Go. Network and community accounted for the largest
differences in this direction. Identity used about 19 MiB more in Rust.
The monolith result went the other way. Process counts, caches and CPU
limits differ between deployments, so compare languages within a
deployment.

### Template demo profile selector

The selector returned two members for a limit of eight and the same
first member for a limit of one. Admin and operator queries returned
one profile each. All three implementations returned matching profiles
in the same order within each deployment.

Each value below is the median time in milliseconds of 11 serial GETs
over one connection after two preliminary requests. The mixed workload
above uses concurrent clients and reports p95. The eligibility probe
uses the fixed Budapest coordinates from that workload.

| Deployment and server | Members, limit 8 | Member, limit 1 | Admin | Operator | Eligibility |
| --- | ---: | ---: | ---: | ---: | ---: |
| Monolith Java | 5.31 | 2.46 | 2.00 | 2.39 | 3.02 |
| Monolith Go | 6.51 | 3.42 | 0.58 | 0.60 | 1.26 |
| Monolith Rust | 2.63 | 3.44 | 2.13 | 1.91 | 1.58 |
| KVM Java | 96.66 | 95.94 | 3.39 | 4.18 | 8.73 |
| KVM Go | 93.37 | 91.09 | 0.82 | 0.79 | 5.95 |
| KVM Rust | 93.01 | 92.53 | 0.89 | 0.65 | 6.56 |

On the E2E seed, reading only the fields needed by the Java selector
reduced the combined BSON size for four profiles from 2,370 to 1,519
bytes (35.9%). This is a measurement of database documents, independent
of the HTTP response size. The Java selector checks eligibility once
per distinct location in the result. The timings include location
lookups and cannot establish how much time the projection alone saved.

Both deployments had two members. The monolith used one Budapest and
one Berlin location. Both members in the KVM fixture used the same Berlin
location. A single member still took 91–96 ms on KVM. Reducing the limit
did little to change the measured time. The separate eligibility request
alone cannot account for this delay. These timings do not identify
the underlying cause.

### Rust memory and throughput

MSC-134.34 uses the existing [monolith measurements](#monolith-measurements-after-the-fixes)
as the reference. Backend Go reached 1,720 requests/s at 60.84 MiB RSS.
The Rust monolith reached 1,792 at 132.72 MiB. The Rust process used
0.91 ms of CPU per request versus 1.39 ms in the recorded Go run.
These figures divide total server CPU time sampled across three trials by
completed requests. They exclude MongoDB, the client and other processes.
They include any concurrent work inside the server.

#### What was resident in the 133 MiB run

The original 132.72 MiB value is a median of samples. The second trial
ended at 132.82 MiB RSS, including 40.37 MiB of file-backed pages and
92.46 MiB of anonymous memory, with rounding. The latter includes
allocator memory, stacks and other mappings. That run did not record
the allocator state. In the [separate instrumented run](#native-monolith-memory),
the last sample had 108.80 MiB RSS with 12.42 MiB allocated and
54.22 MiB free in glibc arenas. Those counters describe allocator space.
They cannot tell us exactly how much of the original 132.72 MiB was idle.

#### Why KVM looks different

The second Backend KVM run used the same eight images per language,
the same five reads and eight clients through the two SSH forwards.
The order was Rust, Go, Java. Warmup lasted 60 seconds per deployment,
followed by three 12-second trials. All measured requests returned HTTP
200. The five decoded responses matched the KVM Java control in each
deployment. Rust served 8% more requests/s than Go in this repeat and
15% more in the [earlier run](#kvm-measurements-after-the-fixes).
Individual trials overlap. Java continued to improve across its trials.

| Server | Trial 1 | Trial 2 | Trial 3 | Median req/s | p95 ms | RSS MiB | Mean cores | Requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Rust | 731 | 799 | 851 | 799 | 31.34 | 516.04 | 0.86 | 28,660 |
| Go | 733 | 762 | 740 | 740 | 34.97 | 681.54 | 1.04 | 26,895 |
| Java | 270 | 344 | 388 | 344 | 72.81 | 2,721.54 | 2.24 | 12,080 |

RSS above sums the eight server processes during load. The next table
uses snapshots from Linux `smaps` in MiB. PSS divides each shared page
between its users. Anonymous and file-backed PSS are independent medians
of the three end-of-trial snapshots. None of the sampled processes used
swap.

| Server | RSS before load | RSS after warmup | Trial PSS | Anonymous PSS | File PSS | RSS after 35 s idle |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Rust | 513.53 | 515.93 | 500.91 | 345.81 | 155.11 | 516.04 |
| Go | 736.09 | 681.34 | 679.05 | 564.72 | 114.33 | 488.99 |
| Java | 2,513.37 | 2,706.33 | 2,555.40 | 2,529.14 | 26.26 | — |

The Rust services that load translation catalogs each had 54–60 MiB of
anonymous PSS. Assets and Help used 4.25 and 3.27 MiB respectively.
The services also differ in workers, routes and database activity.
Each service has its own process. Even when a single service uses less
memory than the monolith, the deployment repeats the runtime and some
caches. Six services load the catalog independently.

The two services handling the timed reads show only part of the picture.
On Identity, Rust used 25.95 MiB more RSS than Go. Help saved 3.80 MiB.
The remaining six services account for the reversal in the total.
The table reports per-service medians in MiB. Go heap columns count
resident pages mapped as Go heap, including space retained by the runtime.

| Service | Rust RSS | Rust anon PSS | Rust file PSS | Go RSS | Go heap before | Go heap during | Go heap after |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| affinity | 72.93 | 53.77 | 17.23 | 118.04 | 100.24 | 100.31 | 54.79 |
| assets | 24.71 | 4.25 | 18.67 | 23.81 | 7.21 | 6.95 | 6.03 |
| communication | 79.76 | 56.30 | 21.54 | 104.25 | 84.63 | 84.64 | 46.66 |
| community | 87.82 | 59.98 | 25.91 | 119.75 | 97.42 | 97.43 | 69.86 |
| help | 15.91 | 3.27 | 10.74 | 19.71 | 5.23 | 5.55 | 5.48 |
| identity | 88.51 | 57.16 | 29.50 | 62.56 | 97.49 | 39.55 | 40.21 |
| network | 70.28 | 55.27 | 13.08 | 109.78 | 92.08 | 92.11 | 47.18 |
| payments | 76.13 | 55.80 | 18.43 | 122.14 | 103.66 | 103.71 | 68.71 |

Go heap mappings accounted for 529.28 MiB of resident memory during the
KVM trials. After 35 seconds idle, total Go RSS fell below Rust RSS.
The time of the sample therefore matters. The KVM and monolith tests
also differ in concurrency, data and transport. Their throughput numbers
cannot isolate the cost of splitting the server.

#### Rust monolith controls

The Backend E2E server ran with the same database container, release
binary and five reads. Each setting started a fresh server. Sixteen
clients warmed it for 15 seconds and ran three 12-second trials. The
worker override used `TOKIO_WORKER_THREADS=2`. The allocator override
used `MALLOC_ARENA_MAX=2` on Debian with glibc. All comparisons used
the application HTTP path and database.

| Tokio workers | glibc arenas | Trial 1 | Trial 2 | Trial 3 | Median req/s | p95 ms | CPU ms/req | RSS MiB |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 12 | Default | 1,603 | 1,640 | 1,766 | 1,640 | 24.95 | 0.95 | 84.61 |
| 2 | Default | 1,790 | 1,769 | 1,730 | 1,769 | 24.24 | 0.79 | 98.26 |
| 12 | Up to 2 | 1,477 | 1,535 | 1,511 | 1,511 | 29.08 | 1.45 | 75.45 |
| 2 | Up to 2 | 1,764 | 1,482 | 1,519 | 1,519 | 29.06 | 0.88 | 70.20 |

| Tokio workers | glibc arenas | Before load | After warmup | Anonymous | File-backed | Peak RSS |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 12 | Default | 76.45 | 83.66 | 46.89 | 37.89 | 84.99 |
| 2 | Default | 98.24 | 98.25 | 55.59 | 42.86 | 108.30 |
| 12 | Up to 2 | 75.25 | 75.30 | 37.66 | 37.79 | 75.58 |
| 2 | Up to 2 | 70.07 | 70.07 | 32.32 | 37.88 | 70.32 |

These memory samples are in MiB. The first reading followed response
validation. Anonymous and file-backed RSS are medians after the three
trials. The peak comes from the kernel high-water mark. All 235,770
measured requests passed. The order was two workers, two workers with
the arena limit, twelve with the limit, then the default settings.

The default run used 84.61 MiB, well below the earlier 132.72 MiB
measurement. The two builds and startup sequences differ. RSS can
change substantially with the allocation pattern during startup. The
[allocator samples](#native-monolith-memory) also showed free space
retained inside glibc. A single RSS reading cannot establish the amount
of live application data.

The KVM guest has four virtual CPUs and each server container has a
two-CPU quota. The E2E monolith had no CPU quota. Two Tokio workers on
the monolith used 55.59 MiB of anonymous RSS, close to the 57.16 MiB
anonymous PSS of Identity. The two deployments also differ in binary
contents, database layout and background work. KVM uses separate real
and demo databases. E2E shares one database and catalog.

**Decision.** Leave worker and allocator settings automatic. Limiting
arenas lowered RSS under both worker settings. Both limited runs had
worse p95 and throughput. Reducing the worker count alone did not
consistently lower memory. These short trials ran on a shared host.

#### Where the Rust server spends time

The default run's endpoint p95 values were 9.06 ms for Help, 8.47 ms
for Privacy, 8.00 ms for Terms, 9.20 ms for eligibility and 32.88 ms
for the eight-member demo selector. In a separate serial check, the
median selector request took 13.69 ms. The active documents took
1.17–1.54 ms each.

The selector checks memberships and resolves eight distinct points
through a single MongoDB aggregation with a spatial match per point.
Over 52 sequential selector requests, MongoDB recorded 418 additional
reads on `countryPartitions`, including background activity. This is consistent with
416 spatial lookups across the 52 requests. Nested operations can
overlap in MongoDB counters, so their accumulated times cannot be
added to derive request latency. The region check and the membership
rules stayed in place.

### MSC-134.36 Rust code changes

The catalog reader requests at most 1,024 messages per MongoDB batch.
This trades more cursor round trips during refresh for smaller temporary
buffers. The demo selector reads workspace identifiers directly from BSON.
It still checks memberships that appear after the last requested profile.
Template can stop at the limit because it has no membership lookup.

Both builds used 12 automatic Tokio workers and default glibc settings.
Two series reversed the build order. Each started with fresh E2E data.
Only the application container changed between runs in a series.
The same five reads ran with 16 clients, a 15-second warmup and three
12-second trials per row. All 361,400 measured requests passed.

| Series | Server start | Rust build | Median req/s | p95 ms | CPU ms/req | RSS MiB |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| A | First | Changed | 1,574 | 25.29 | 0.86 | 120.14 |
| A | Second | Original | 1,715 | 24.09 | 0.94 | 82.33 |
| A | Third | Changed | 1,734 | 23.03 | 0.79 | 73.45 |
| B | First | Original | 1,739 | 23.67 | 0.93 | 146.11 |
| B | Second | Changed | 1,627 | 25.50 | 0.85 | 73.91 |
| B | Third | Original | 1,539 | 26.44 | 0.98 | 84.59 |

Compare the first starts with each other and the restarts within each
series. The changes reduced server CPU time per request in all three
comparisons. On restart they saved 8.88 and 10.68 MiB. The first start
used more memory in both series. Throughput rose on restart but fell
on the first start. The results support a memory and CPU improvement.
They do not establish a general speedup or a lower RSS than the recorded
Go monolith.

All four Backend catalogs and both Template catalogs matched the original
Rust responses, as did 12 role and limit combinations per product. The
first Template build reused an older Cargo artifact and was excluded.
The verified build recompiled the base library and Template server.

On KVM the same five reads ran with eight clients against the eight
Rust services. All 30,240 measured requests passed and the responses
matched Java. Combined median RSS fell from 516.04 to 377.00 MiB.
It was 377.05 MiB after 35 seconds idle. Median throughput rose from
799 to 844 requests/s and p95 fell from 31.34 to 29.44 ms. The two
throughput ranges overlap (731–851 and 822–848 requests/s). The memory
saving was already visible before load, at 513.53 versus 372.17 MiB.

## MSC-136 backend list latency

The Java query for three selected services went from 44.50 ms to 14.97
and 17.78 ms at the median. Go served the final chat page faster in both
runs, but its first page took longer. Rust improved on the first chat
page. The service query already filtered by ID in Go and Rust. Neither
showed a speedup there.

Each cell shows **median / p95 in milliseconds**. One HTTP client sent
15 warm-up requests and 35 timed requests per query to each local E2E
monolith. The first run used fresh databases per server. The repeat
switched servers on one database. Ordered IDs, totals and cursors matched
the MSC-135 baseline for all three queries.

| Server | Request | MSC-135 | MSC-136 | MSC-136 repeat |
| --- | --- | ---: | ---: | ---: |
| Java | Chats, first page | 34.26 / 44.53 | 34.16 / 52.12 | 39.51 / 60.55 |
| Java | Chats, final page | 42.75 / 94.24 | 21.76 / 55.05 | 21.71 / 28.24 |
| Java | Selected services | 44.50 / 81.35 | 14.97 / 24.01 | 17.78 / 57.77 |
| Go | Chats, first page | 11.79 / 20.86 | 16.57 / 18.56 | 15.81 / 18.00 |
| Go | Chats, final page | 15.88 / 20.03 | 6.82 / 8.42 | 6.29 / 10.93 |
| Go | Selected services | 4.91 / 11.38 | 5.78 / 12.76 | 5.52 / 8.98 |
| Rust | Chats, first page | 20.65 / 28.76 | 9.52 / 11.21 | 10.40 / 15.28 |
| Rust | Chats, final page | 12.51 / 19.62 | 12.17 / 24.67 | 9.72 / 11.84 |
| Rust | Selected services | 4.48 / 5.38 | 5.89 / 13.42 | 4.69 / 8.33 |

The chat requests used `/activities/chats/page` sorted by unread count
with a limit of 12. The first page returned 12 of 1,320 conversations.
Offset 1,317 returned the last three, so the server could infer the
total without a separate count. The service request used three
`serviceIds` out of 1,200 seeded offerings at `/service-offerings`.
These short runs on a shared workstation measure request latency.
They do not isolate the effect of an index or establish peak throughput.

### Go follow-up on one MongoDB instance

The first-page slowdown above did not reproduce consistently. With the
same Go image and database, consecutive first-page medians ranged from
10.16 to 16.90 ms. MongoDB showed a separate scan for event stage data.
After adding the existing Java `ownerId` index to the shared MongoDB
setup, Java, Go and Rust all used it. That lookup examined zero documents
instead of five for the same four owner IDs.

The final comparison used the same database throughout. It ran the new
image twice, the previous image twice with the six new indexes hidden,
then the new image twice with those indexes restored. Each run had 10
warm-ups and 35 timed requests per query. The ranges below show the
lowest and highest run medians in milliseconds.

| Request | MSC-135 | MSC-136 with six indexes |
| --- | ---: | ---: |
| Chats, first page | 15.88–21.63 | 10.16–17.06 |
| Chats, final page | 11.36–11.49 | 6.61–10.53 |
| Selected services | 4.93–8.27 | 4.44–9.23 |

Only the final chat page was consistently faster in this comparison.
The first-page and service ranges overlapped.

## MSC-136 JavaScript loading before pagination

Chrome loaded the production web builds against the Go E2E servers.
Each row counts additional scripts requested at that step. The first run
used a hard reload with caching disabled. After priming the cache, a normal
reload and the same demo login reused every script. The file names and
decoded sizes matched between runs. Use these measurements as the baseline for client changes.

| Client commit | Step | Scripts | Cold transfer B | Decoded B | Warm transfer B | Cache hits |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Backend `09d755b8a123` | Entry | 3 | 447,039 | 1,747,512 | 0 | 3 |
| | Sign-in | 6 | 574,103 | 2,442,995 | 0 | 6 |
| | Chat list | 3 | 127,780 | 570,741 | 0 | 3 |
| | Conversation | 0 | 0 | 0 | 0 | 0 |
| Template `ca8e9c9cfed6` | Entry | 3 | 376,150 | 1,470,842 | 0 | 3 |
| | Sign-in | 5 | 216,868 | 935,418 | 0 | 5 |
| | Chat list | 0 | 0 | 0 | 0 | 0 |
| | Conversation | 0 | 0 | 0 | 0 | 0 |

## MSC-137 JavaScript loading and page requests

Headless Chrome recorded each route separately on the production clients
with Java E2E servers and the same demo accounts. The backend client went
from `09d755b8a123` to `344d79a92` and Template from `ca8e9c9cfed6` to
`6dbc52d`. Each cell with an arrow shows before → after. Counts refer to
additional scripts at that step. The hard reload disabled caching. The
warm run followed a cache-priming visit. The local certificate prevented
service worker registration, so cache hits measure Chrome's HTTP cache.

| Step | Scripts | Cold transfer B | Decoded B | Warm hits |
| --- | ---: | ---: | ---: | ---: |
| Backend entry | 3 | 447,039 → 446,880 | 1,747,512 | 3 |
| Sign-in | 6 | 574,103 → 574,180 | 2,442,995 → 2,443,159 | 6 |
| Ratings | 3 | 82,566 → 82,778 | 383,597 → 384,256 | 3 |
| Admin entry | 14 | 2,254,973 → 2,254,986 | 10,268,603 → 10,269,049 | 14–15 of 15 |
| Reports | 1 | 34,578 → 34,536 | 201,244 → 201,068 | 1 |
| Feedback | 1 | 6,458 → 6,465 | 22,503 → 22,547 | 1 |
| Template entry | 3 | 376,150 → 376,145 | 1,470,842 | 3 |
| Sign-in | 5 | 216,868 → 216,929 | 935,418 → 935,586 | 5 |
| Sample cards | 0 | 0 | 0 | 0 |

Warm transfers were zero except on admin entry, where the existing
5,003,826-byte script sometimes transferred about 948 kB again. Chrome
traced it to another admin chunk. The Angular build graphs had identical
module membership across all 244 backend and 90 Template JavaScript outputs.
The first-use files followed the pattern `chunk-<hash>.js`.

| Screen | Before | After |
| --- | --- | --- |
| Ratings | 5ad0bfba, 237d69c1, 4d6eb275 | c731e8a8, 237d69c1, bd89e38f |
| Reports | bfe4698d | 1c2ca6db |
| Feedback | 18494de7 | 70d7ace1 |

Opening Ratings made one `GET /activities/rates/page` on both runs after the
change. The previous client also fetched `GET /activities/rates`. Java, Go
and Rust returned matching counts for the same viewer's 91 visible ratings.
The first page includes the counts and subsequent cursors omit them. The
server still filters the viewer's ratings in memory. Offline fallback can
only display downloaded rows and pending changes.

## MSC-138 Template server comparison

The four new Template servers used Python 3.13 with Starlette and Uvicorn,
Node.js 24 with Fastify, ASP.NET Core on .NET 11 and PHP 8.4 with Workerman.
The Java, Go and Rust rows come from the MSC-134 [monolith](#monolith-measurements-after-the-fixes)
and [KVM](#kvm-measurements-after-the-fixes) runs. They were recorded earlier
on the same development host. Small differences between runs are inconclusive.

### Template monolith with 16 clients

| Server | Req/s | p50 ms | p95 ms | p99 ms | RSS MiB | Mean cores | Requests | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Java | 2,367 | 4.48 | 10.45 | 15.19 | 699.26 | 2.27 | 84,375 | 0 |
| Go | 3,100 | 3.15 | 8.35 | 13.74 | 27.32 | 1.52 | 109,875 | 0 |
| Rust | 3,196 | 3.01 | 8.25 | 13.28 | 35.07 | 1.04 | 115,925 | 0 |
| ASP.NET Core | 3,011 | 3.24 | 8.96 | 14.22 | 155.55 | 1.66 | 108,615 | 0 |
| Node.js | 2,280 | 4.80 | 10.57 | 15.33 | 1,725.72 | 3.27 | 82,250 | 0 |
| Python | 2,300 | 5.04 | 12.28 | 16.79 | 1,015.84 | 2.48 | 82,955 | 0 |
| PHP | 2,565 | 3.95 | 14.87 | 21.79 | 397.82 | 0.61 | 98,125 | 0 |

ASP.NET Core had the highest median throughput among the four new monoliths.
The Python and Node.js trial ranges overlapped. PHP delivered 2,220, 2,565
and 3,372 requests/s in succession. Its median hides a large change across
the three short trials.

### Template KVM with eight clients

| Server | Req/s | p50 ms | p95 ms | p99 ms | RSS MiB | Mean cores | Requests | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Java | 105 | 14.49 | 365.06 | 462.26 | 1,157.32 | 0.71 | 3,845 | 0 |
| Go | 115 | 9.01 | 347.95 | 412.98 | 89.25 | 0.09 | 4,215 | 0 |
| Rust | 117 | 8.98 | 348.89 | 416.47 | 90.03 | 0.07 | 4,265 | 0 |
| ASP.NET Core | 118 | 15.80 | 304.64 | 403.71 | 543.99 | 0.16 | 4,300 | 0 |
| Node.js | 114 | 10.02 | 347.30 | 417.75 | 1,323.57 | 0.29 | 4,225 | 0 |
| Python | 116 | 11.62 | 330.01 | 408.75 | 1,005.44 | 0.29 | 4,205 | 0 |
| PHP | 69 | 98.23 | 279.21 | 306.99 | 523.15 | 0.05 | 2,855 | 0 |

The ASP.NET Core, Node.js and Python medians were within four requests/s
of one another on KVM. Their slowest endpoint at p95 was the demo selector
(404–418 ms). PHP served 69, 68 and 93 requests/s. Its document requests
had the highest p95 (290–294 ms), and half of all requests took at least
98 ms in the median trial. These timings do not isolate a cause.

### Workload and checks

The [public read scenario](../../../tests/e2e/stress/backend/scenarios/server-public-reads.json)
cycles through help, privacy, terms, eligibility and demo users in equal
proportions. Each server warmed up for 15 seconds and ran three 12-second
trials. The tables report the median of each trial statistic and the sum of
requests and errors. The four new implementations returned HTTP 200 on all
371,945 monolith and 15,585 KVM requests. Before each series we compared
all five decoded JSON responses with the Java control for that deployment.
All matched.

The host ran Linux 6.8.0-149-generic on an Intel Core i5-1335U with 12 logical
CPUs. The monolith client connected directly to the E2E server with fresh
data and no container CPU or memory quota. KVM kept the lab data and used
SSH forwards to the identity and help services. Each service had a two-core
CPU quota. Functional checks used the gateway. The MSC-138 data includes
the 1.6.0 MongoDB migration and the intervening application changes.
Profiles ran serially. The timings predate the final contact-chat opening
and mobile response header changes.

We sampled the application every 250 ms. Mean cores are CPU seconds per
elapsed second. The new measurements sum resident memory (RSS) for all
processes in the application container or in all four KVM service containers.
This includes supervisors and background workers. Shared pages can count
more than once. Earlier servers used a single process per container.
The database, cache, proxy and load generator are excluded.

| Runtime | Monolith processes | KVM processes across four services |
| --- | ---: | ---: |
| ASP.NET Core | 1 | 4 |
| Node.js | 13 | 12 |
| Python | 14 | 16 |
| PHP | 15 | 18 |

### Template deployment checks

For each of the four new servers the final build passed 19 backend E2E
cases, 27 gateway checks in each of the local dev and prod profiles, and
37 checks on KVM. The four application services per language started from
their own locked images and recorded zero restarts. Additional E2E checks
covered access to private media, contact approval and reopening, mobile
build headers, WebSocket messages and calls, account cleanup and delivery
retries.

The prod profile used isolated local volumes. Operator update checks used
a signed test catalog and stopped at host approval. Mail delivery used a
local test receiver. These runs did not install a production package or
send live Firebase, Huawei or SendGrid messages.

One negative check differed across implementations. With a valid media
cookie and an empty key, Java checks access first and returns HTTP 403.
The four new servers validate the key first and return HTTP 400, following
Go and Rust. All four returned HTTP 401 without a session. No response
exposed private content.

## MSC-139 full product rerun

On December 20, 2026 the full product ran the [same five public reads](../../../tests/e2e/stress/backend/scenarios/server-public-reads.json)
with one stack at a time on the same 12-thread host. Each row summarizes
three 12-second trials of the same version. **RSS and p50 are medians
of the three trial medians.** The other columns give the median of the
three rates, p95s, p99s or mean CPU readings. Only requests are totals.

RSS covers the server processes only. Each sample sums their resident
memory every 250 ms. Mean cores measure application CPU seconds per second
of elapsed time. The monolith and the service deployment have different
client counts, databases and network paths. Compare languages within
each deployment.

### Full product monolith with 16 clients

Compose started a fresh test database for each language. Clients connected
directly to the application. Each run had a 15-second warmup.

| Language | Req/s | p50 ms | p95 ms | p99 ms | RSS MiB | Mean cores | Requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Java | 1,428 | 6.13 | 25.31 | 33.38 | 861.16 | 2.75 | 52,160 |
| Go | 1,993 | 4.13 | 18.14 | 22.97 | 60.79 | 1.60 | 72,170 |
| Rust | 2,019 | 4.09 | 17.96 | 23.01 | 114.84 | 1.34 | 72,890 |

All 197,220 timed requests returned HTTP 200. The five decoded responses
matched across languages. Rust served 1.3% more requests per second than
Go. Their throughput ranges overlapped. Go used 54.05 MiB less RSS.
Compared with the [earlier monoliths](#monolith-measurements-after-the-fixes),
all three improved throughput and p95. Go’s RSS barely changed and
the Java and Rust processes used less memory.

#### Why the Java result moved

Java rose from [612 requests/s](#monolith-measurements-after-the-fixes)
to 1,428. Both runs used Java 25.0.2. Spring started in about 13 seconds
in each. The delay between Compose readiness and warmup was about
3 seconds in the earlier run and 30 seconds in the rerun. The runner
waited for at least 80% host CPU idle over three samples. The earlier
`EventScheduler` activity overlapped warmup. This
time the same burst of log messages preceded warmup.

The earlier throughput was still rising sharply when measurement ended.
The Java demo selector’s p95 fell from 101.29 to 33.36 ms even though
the body of `queryDemoUserListItems(Integer, String)` was unchanged.
MSC-136 also changed the seed data. The same eight demo IDs were
returned, with city and coordinate changes on six. The other four
decoded responses matched the earlier run. The two medians describe
different startup conditions and revisions. They cannot isolate the
effect of the Java code changes.

### Full product on KVM with eight clients

The eight services started from the pinned images on the same virtual
machine, in Rust, Go, Java order. The guest retained its data across a
restart before Java. Eight clients used SSH forwards to Identity and Help
for a 60-second warmup and the timed reads. All eight processes count
toward RSS, including the six outside the direct request path.

| Language | Req/s | p50 ms | p95 ms | p99 ms | RSS MiB | Mean cores | Requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Java | 409 | 9.89 | 60.99 | 87.17 | 2,640.90 | 2.08 | 14,480 |
| Go | 835 | 4.38 | 30.25 | 41.24 | 236.44 | 0.91 | 30,200 |
| Rust | 870 | 4.18 | 28.06 | 37.48 | 269.72 | 0.77 | 31,500 |

All 76,180 timed requests returned HTTP 200. The five decoded responses
matched across languages and agreed with the earlier Java KVM run.
Each deployment passed
20 public checks and 19 session checks. The same eight containers were
ready at both ends of each run, with zero restarts. Java throughput
rose throughout the trials, so the median describes this short window.

#### Server processes and the virtual machine

| Language | Before load MiB | After warmup | Peak under load | After 35 s idle | Whole guest after 35 s idle, GiB |
| --- | ---: | ---: | ---: | ---: | ---: |
| Java | 2,407.15 | 2,632.57 | 2,686.01 | 2,700.83 | 4.17 |
| Go | 235.77 | 236.41 | 238.35 | 236.76 | 1.87 |
| Rust | 256.53 | 269.59 | 269.91 | 269.89 | 1.81 |

The first four memory columns cover the eight server processes. The
first snapshot follows the response checks. Peak is the largest sample
during timed requests. The guest estimate uses `MemTotal - MemAvailable`
from `/proc/meminfo`. It includes Linux, K3s, the database and supporting
services. The Go processes used less memory than Rust in this test, while
the two single guest snapshots were within 0.06 GiB of each other.
These idle snapshots cannot establish the capacity needed at peak load.

<details>
<summary>Memory by service and shared pages</summary>

| Service | Go RSS MiB | Rust RSS MiB | Java RSS MiB |
| --- | ---: | ---: | ---: |
| affinity | 27.70 | 45.36 | 360.14 |
| assets | 23.41 | 25.19 | 281.02 |
| communication | 57.22 | 57.52 | 368.56 |
| community | 26.82 | 36.53 | 397.89 |
| help | 19.77 | 15.93 | 288.13 |
| identity | 36.52 | 48.60 | 427.74 |
| network | 22.39 | 17.61 | 252.38 |
| payments | 22.47 | 22.98 | 264.21 |

Each service has its own median. Adding the rows can give a slightly
different result from taking the median of simultaneous totals. RSS
counts shared pages in each process. PSS apportions them between users.
The PSS figures below are medians of the three end-of-trial snapshots
from Linux `smaps_rollup`. No sampled server process used swap.

| Language | Eight processes, PSS MiB at trial ends |
| --- | ---: |
| Java | 2,473.11 |
| Go | 236.49 |
| Rust | 254.60 |

</details>

#### What changed between the KVM runs

The [earlier eight-service comparison](#why-kvm-looks-different)
put Rust at 516.04 MiB and Go at 681.54 MiB. The [first Rust changes](#msc-13436-rust-code-changes)
reduced Rust to 377.00 MiB. The latest run reduced that by a further
107.28 MiB. Go fell by 445.10 MiB, leaving it 33.28 MiB below Rust.
Rust served 4.2% more requests per second than Go in this run.

Six Go and Rust services used to load translation catalogs independently.
Now they use the versioned translations served by Communication. The
largest reductions were already visible before warmup. Other behavior
changed too, including cross-service notifications and payment handling.
The comparison measures the combined effect of the builds.

Java already used the remote translation path. The client configuration,
remote message implementation and endpoint are byte-identical between
Server `0e49d03` and Base `3685fa2`. Java did change elsewhere, including
shared account and help code, list queries and MongoDB startup. The
Java RSS decrease of 80.64 MiB and the throughput increase from 344 to
409 requests/s cannot be attributed to one change.

The MSC-134 release snapshot is Backend `9671123d1`, Server `0e49d03`
and Base `493a174`. The December 20 rerun used the Java images recorded
with Backend `3984156ba`, Server `9b58eabc` and Base `3685fa2`. Go and
Rust used Backend `d2a82bf38`, Server `b54ceaf` and Base `f013654`.
All 24 application images in the guest matched the corresponding locks
in [the deployment configuration](../../../config/microservices/deploy/).

## Build and startup times

The December 19–20, 2026 logs for version 1.6.0 record image builds and
startup separately. Each total adds one build and one startup of those
images. All values are elapsed seconds. For a restart with images already
available, use the Start or Deploy column alone. The totals combine
the intervals before rounding. The article displays whole seconds and
keeps the rounded parts consistent with each total.

### Full product in the MSC-139 rerun

| Language | Monolith build | Start | Total | KVM build | Deploy | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Java | ≈35 | 89.9 | ≈125 | 222.3 | 112.4 | 334.7 |
| Go | 8.1 | 80.5 | 88.6 | 92.9 | 55.1 | 148.0 |
| Rust | 220.9 | 81.0 | 301.9 | 367.9 | 55.5 | 423.4 |

The Go monolith image took 8.1 seconds with its existing compiler cache,
including 4.1 seconds for the Docker step that ran `go build`. The Rust
image took 220.9 seconds. Cargo reported 214 seconds for the release
build. The recipe retained dependencies and rebuilt the Base and Server
crates. The Java monolith reused the MSC-138 image. Its original build
took approximately 35 seconds from the start of the Compose log to image
creation and export. Gradle reported 25 seconds within that interval.

The KVM build logs cover the same application images as the rerun.
Java built all eight, Go built six and reused two, and Rust built seven
and reused one. Cargo reported 319 seconds inside the 367.9-second
Rust build. Deployment used all eight images for each language. The
guest already had every required image. Its two resumes each took about
26 seconds, excluded from the deployment times. The measurements describe
the cache state of these particular builds.

### Full product in the earlier MSC-134 measurements

| Language | Monolith build | Start | Total | KVM build | Deploy | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Java | 37.5 | 89.6 | 127.1 | 108.6 | 135.3 | 243.9 |
| Go | 54.7 | 90.5 | 145.2 | 92.5 | 81.5 | 174.0 |
| Rust | 222.1 | 81.0 | 303.1 | 322.0 | 104.3 | 426.2 |

The Rust monolith image took about four times as long to build as the Go
image. Once built, the Rust stack started about nine seconds faster.
For the eight services, Cargo reported 281 seconds for the optimized Rust
build within a 322-second image build. The equivalent Go image build took
92 seconds. Including deployment, Rust took about 252 seconds longer.

### Template with four services on KVM

| Language | Monolith build | Start | Total | KVM build | Deploy | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Java | 22.7 | 39.9 | 62.6 | 79.4 | 89.1 | 168.5 |
| Go | 18.8 | 39.2 | 58.0 | 33.5 | 54.3 | 87.8 |
| Rust | 86.2 | 35.2 | 121.4 | 120.9 | 54.8 | 175.6 |
| C# / ASP.NET Core | 6 | 39.6 | 45.6 | 16 | 88.6 | 104.6 |
| JavaScript / Node.js | 4 | 33.9 | 37.9 | 22 | 79.0 | 101.0 |
| Python | 6 | 33.9 | 39.9 | 19 | 100.5 | 119.5 |
| PHP | 8 | 34.3 | 42.3 | 24 | 103.1 | 127.1 |

### Timing boundaries

- **Build** covers creation of the application image or set of service
  images, including compilation where applicable. Existing dependencies,
  Docker layers and local build caches were available. Java used previously
  published local Base artifacts. Go and Rust built from Base sources.
  These timings exclude the Angular build and infrastructure image builds.
- **Monolith start** covers Compose startup on fresh test volumes through
  the health checks, including data initialization. The images were
  already built. The readiness check covered the whole stack.
- **KVM deploy** includes transferring missing images, applying the
  deployment and waiting for workload readiness. The guest retained its
  data. Only two images needed transferring in the MSC-134 Java run, compared
  with eight for Go and Rust. Each Template run transferred four images.
  Stopping the previous services, forwarding ports and running the test
  suite are outside this interval.
- **VM preparation** took about 23 seconds for the MSC-134 run and 27
  and 26 seconds for the two Template batches. These intervals include
  lab preparation and resuming an existing VM before the first deployment.
  Each batch shared that cost across its languages.

### Measurement records

The December 20 rerun timed Compose from `up --no-build --pull never`
through `--wait` on new test volumes. For KVM, the interval spans
`workloads.py up` through readiness. It excludes stopping the previous
application, VM startup and the public checks. The Java builds come from
the MSC-138 alignment logs. Go and Rust used the MSC-139 service assembly
logs and the monolith image builds immediately before this test.

The December 19 monolith runs used the MSC-134.36 Java and Go confirmation
logs and the Rust confirmation logs (`confirm36` and `confirm134x`).
The KVM runs used the corresponding `step36` image builds and
`134opt36` workload logs. The final deployment labelled `restore` ran Java.
Build and startup times came from the creation and last write of the
individual step logs, checked against the surrounding run timestamps.

The December 20 MSC-138 runs used the `verify13` build sequence, `perf12`
Compose runs and the first four-language KVM measurement batch. Build
intervals came from consecutive timestamps in the serial runners. The
last monolith interval, PHP, includes a PHP syntax check before the
first Compose run. The KVM image intervals include recording and checking
the image identities. The runner transferred images in a separate step,
so the KVM column adds the import and workload startup intervals.

The batches used different revisions and cache states. Compare large
differences within a batch. These timings do not predict the cost of a
single-file incremental build or the startup time of a process in isolation.

## MSC-144 Rust release builds

On December 26, 2026 the full server took 28.6 seconds with mold, a fresh
Cargo target and a populated Kache store. Starting both caches empty took 321.1
seconds with the same tools, compared with 336.4 seconds using plain
Cargo. Template was faster cold with plain Cargo.

Keep Cargo and LLD as the default. Kache is useful on persistent builders
that often lose the Cargo target or rebuild unchanged crates. Repeating
the unchanged plain Backend build took 2.54 seconds. Docker reused its
build layer, skipped Cargo and exported the same executable.

### Empty target versus empty compiler caches

Each cell gives elapsed seconds from Buildx invocation through local
executable export, followed by Cargo time in parentheses. The repeat used
the same sources and Kache store with a second empty Cargo target. Each
build in the table ran Cargo. The Docker layer cache could not supply the
compiled application.

| Product | Builder | Cold, seconds | Repeat, seconds | New hits / misses on repeat |
| --- | --- | ---: | ---: | ---: |
| Backend | Cargo + LLD | 336.4 (331) | — | — |
| Backend | Kache + mold | 321.1 (312) | 28.6 (9.77) | 390 / 0 |
| Template | Cargo + LLD | 197.8 (190.4) | — | — |
| Template | Kache + LLD | 230.1 (214.8) | 23.6 (15.23) | 369 / 0 |
| Template | Kache + mold | 218.3 (212) | 21.9 (7.14) | 369 / 0 |

All cold Kache runs had zero hits. The repeats produced byte-identical
executables within each pair. The counts are differences between cumulative
Kache reports. The counters track compiler requests. The Backend
store reported about 1 GiB of blobs under a 4 GiB limit. These measurements
exclude transferring the store to a different CI runner.

### What changes the result

- **Linker.** On the same Template object files, the median final link
  took 270 ms with LLD 23.1.5 and 179 ms with mold 3.1.0, a 91 ms saving.
  The compiler driver ran LLD, mold, mold, LLD twice on identical inputs.
  We verified the linker in each executable's ELF comment.
  Sampling the plain Backend build every 20 ms put its final LLD invocation
  at about 0.71 seconds.
- **Application edit.** With third-party dependencies retained in both
  targets, changing one error string in Template took 89 seconds in Cargo
  with LLD alone and 27.66 seconds with Kache and LLD (34.0 seconds
  including export). Kache recorded one hit for Base and one miss for the
  application. Both binaries contained only the updated message. We compare
  Cargo times because a missing linker timing file required a separate
  export of the first compiled layer. The linker experiment above was a
  separate run.
- **Backend edit.** With the full application, Kache and mold reused Base
  and rebuilt the edited server in 225.3 seconds including export. The
  executable contained the backdated change. Other work on the host
  increased memory pressure during this run. Treat this as an example of
  a partial cache hit.
- **Base edit.** Changing a Base startup string with the original Template
  sources caused two misses. The 97.8-second build included the new Base
  string and excluded the old one. Returning to the original inputs
  restored the original binary byte for byte. The application links Base code,
  so a Base change must invalidate the dependent executable.

In the plain Template build Cargo attributed 78.9 seconds to Base, including
26.7 seconds in the compiler front end and 52.2 seconds in code generation.
Code generation was the larger share for that crate. Those timings do not
isolate the trait solver or borrow checker, or establish that LLVM alone
accounts for the build time.

### What was tested

The Linux x86-64 host had a Core i5-1335U, 12 logical CPUs and about 15 GiB
of RAM. Docker Buildx 0.39.1 built only the native monolith's `artifact`
target with Rust 1.100.1, Cargo `--locked --release` and the existing
[release defaults](https://doc.rust-lang.org/cargo/reference/profiles.html#release)
(opt-level 3, 16 codegen units, `lto = false`, panic unwind). The reported
28-second CI build used fat LTO, one codegen unit and panic abort. We kept
the product profile fixed to compare tools. The tests excluded application
startup, runtime images, KVM services, publication and deployment.

The inputs were Backend `caab985d0` with its Server submodule `e2e9367`,
Template `7d0faf2` with its own server, and Base `v1.6.0` (`0166eb5`).
Both locked Rust applications require Base `=1.6.0-rust`. The two recipes
retain the MSC-134 safeguard from Backend `9671123d1` and Template
`7b4c080`. On a Docker layer miss they clean the two local packages
before compiling. This matters when source timestamps predate the outputs.
All edit tests used disposable copies and backdated the changed files to
January 1, 2000.

Cold means no previously compiled application, Base or third-party crates.
The toolchain, builder layers and downloaded crate sources could be reused.
The Backend Kache run fetched some additional crate sources during the first
few seconds. Individual runs on a shared host do not resolve small timing
differences. Two interrupted trials under memory pressure were excluded.
The experimental [mold build](https://github.com/rui314/mold/releases/tag/v3.1.0)
used `-C link-arg=-fuse-ld=mold` and `MIMALLOC_ALLOW_THP=0`. We dropped
that variant because it saved less than a tenth of a second in the paired
link test.
Both cold Backend builds emitted the same five unused-field warnings.

### Repeating the cache test

Run this from either product on a Linux amd64 Docker builder with the matching
Base checkout at v1.6.0. The command exports only the executable into a
new local directory. It downloads the pinned build tools into the builder
on first use. It never starts the application, publishes an image or deploys
a service.

```bash
set -euo pipefail
TIMEFORMAT='Buildx elapsed %3R seconds'
out=$(mktemp -d)
key=msc144-${out##*/}
for builder in plain kache; do
  passes=(first)
  if [[ "$builder" != plain ]]; then passes+=(repeat); fi
  for pass in "${passes[@]}"; do
    time docker buildx build --progress plain --target artifact \
      --build-arg SERVER_LANGUAGE=rust \
      --build-arg RUST_BUILDER="$builder" \
      --build-arg RUST_TARGET_CACHE="$key-$builder-$pass" \
      --build-arg RUST_ARTIFACT_CACHE="$key-$builder" \
      --build-context server-base=../myscoutee-base/server/rust \
      --file server/docker/images/server/native/e2e/Dockerfile \
      --output "type=local,dest=$out/$builder-$pass" server \
      2>&1 | tee "$out/$builder-$pass.log"
    grep -F 'Finished `release`' "$out/$builder-$pass.log"
  done
  if [[ "$builder" != plain ]]; then
    cmp "$out/$builder-first/server" "$out/$builder-repeat/server"
  fi
done
```

The unique target ID makes Cargo start empty on every pass and forces Docker
to execute the build step. The Kache passes keep the same artifact store per
builder. A new key starts the next pair cold. Registry downloads can be reused.
Check the increase in Kache's cumulative hits and misses between runs.
Both builders use LLD. The optional builder adds
[Kache 2.6.0](https://github.com/kunobi-ninja/kache/releases/tag/v2.6.0).

## Docker image sizes

On December 21, 2026, we inspected the existing 1.6.0 Linux/amd64 builds.
The monolith column uses the local `1.6.0-<language>-e2e` server image.
The KVM column covers eight application images for the full product and
four for Template. All 52 service image IDs matched the deployment locks
for the [full product](../../../config/microservices/deploy/) at `d2a82bf38`
and [Template](https://github.com/fssrepository/myscoutee-template/tree/7a564b648e5b9057c458c77a259d3a10edf09eb0/config/microservices/deploy)
at `7a564b6`.

| Product | Language | Monolith image ID | Monolith MiB | KVM set MiB | Shared by all services in that set, MiB |
| --- | --- | --- | ---: | ---: | ---: |
| Full product | Java | `95793dc19146` | 378.5 | 1,125.9 | 214.5 |
| Full product | Go | `cef0b31ab56b` | 368.8 | 514.0 | 324.1 |
| Full product | Rust | `70e2b96f0119` | 435.0 | 741.3 | 324.1 |
| Template | Java | `98808afaed28` | 351.6 | 666.8 | 214.5 |
| Template | Go | `a3565a48c9d9` | 356.2 | 410.6 | 324.1 |
| Template | Rust | `0e0930222409` | 381.4 | 470.0 | 324.1 |
| Template | C# | `67c71fa5fb1d` | 526.1 | 526.1 | 526.1 |
| Template | JavaScript | `adb78a0b9622` | 512.6 | 512.6 | 512.6 |
| Template | Python | `809cfdb5339b` | 439.0 | 439.0 | 439.0 |
| Template | PHP | `59c03211fe0b` | 817.0 | 817.0 | 817.0 |

We used Docker's `Size` for each monolith. For each KVM set we matched
the ordered `RootFS.Layers` to the layer sizes in Docker's image history,
checked that each image summed to its reported size and counted each
identical layer chain once. The last column is already included in the
KVM total. We divided the unrounded byte counts by 1,048,576 to get MiB.
These are uncompressed image sizes. They exclude infrastructure, build
caches and writable data. Compressed transfers, physical disk usage in
the guest and process memory are separate measurements.

The full product's eight Java dependency layers totalled 850.4 MiB.
Go and Rust each used a 324.1 MiB base plus eight distinct executables.
For each of the four other Template ports, the service images shared
all filesystem layers and selected their role through `MYSCOUTEE_ASSEMBLY`.
Their totals match the corresponding monoliths to one decimal place.
