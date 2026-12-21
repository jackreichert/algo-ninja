# SD-019 independent architecture review

I reviewed the 20 exercise briefs on `a2ad1ea` before comparing the routes
with their rubrics. [The audit fixtures](../web/studio-core/tests/SD-019.test.mjs)
build independent graphs without importing the example designs. Each positive
case must meet **every** machine-checkable requirement. Discussion and
unmeasured claims stay open.

For each design, reverse the API call to the downstream application. In case
15 reverse one gateway's budget call. In 16 reverse the urgent dispatcher's
call to its gate. Separately remove every connection touching the component
in the third column, keeping its node. Each mutation must turn the selected
rule into a gap. Every graph must still parse as a valid draft.

| Case and invariant | Alternate design | Disconnected decoy | Original error on these probes |
|---|---|---|---|
| 01 Run reaches an executor | Two API layers and a worker writing results | Worker | False positive on failure-only queue path |
| 02 Listing reads a secondary store | Maintain a search index alongside durable posts | Search index | None |
| 03 Keystroke reads suggestions | Scheduled refresh of cached titles | Cache | None |
| 04 Viewer retrieves posts | Read a replicated timeline | Replica | None |
| 05 Deck reads nearby candidates | Spatial index beside pair state | Geo index | None |
| 06 Message reaches delivery | Queue dispatcher and durable history | Queue | None |
| 07 Download reads file contents | File objects separate from version records | Object store | None |
| 08 Player can retrieve media | Progress database beside a media origin | Object store | None |
| 09 Live segments reach storage | API calls ingest service, CDN reads segment cache | Cache | False negative on intermediate ingest service |
| 10 Consumer persists counts | Stream consumer and scheduled reconciliation | Stream | None |
| 11 Reservation initiates payment | Provider callback through a separate API | Provider | None |
| 12 Trip can reach payment | Location index, trip ledger and payment service | Provider | None |
| 13 Checkout initiates payment | Scheduled settlement beside checkout | Provider | None |
| 14 Customer order persists | Scheduled venue check and separate callback API | Database | None |
| 15 Each gateway shares one refill | Three unequal gateway allocations | Budget service | False positive with one reversed budget call |
| 16 Urgent work reaches a provider | Separate gates and shared failure queue | Provider | None |
| 17 Permission check reads policy | Policy store behind a decision service | Database | None |
| 18 Release stores build output | Service maintains artifact and progress stores | Artifact store | None |
| 19 Tenant changes persist | Relay and scheduled backfill to a second store | Source database | None |
| 20 Order survives on a second store | Replica doubles as browse source | Replica | None |

## Regressions and limits

- **01** A repair worker reachable only via a failure edge earned credit for a normal run. Prefixes and wildcards now skip failure edges. A rule can explicitly name that operation. The same graph passes when the API enqueues normal work.
- **09** Inserting an API in front of a cache-backed ingest service removed credit. The rubric now accepts an application call or load-balancer handoff before that write.
- **15** Two gateways could mask a third gateway with no directed route to the tenant budget. The allocation check now verifies reachability for each participating gateway.

An initial control for 01 and 06 still had a synchronous service after the
worker or queue was unplugged. Both briefs allow that alternative. The
fixtures now use two APIs to isolate the asynchronous path.

No outstanding failures on these probes. Evidence covers graph structure.
It cannot establish workload identity on a shared edge, correct policy logic,
provider behavior, or real latency. Those require discussion or measurements.

## Reproduction

With the SD-019 changes on the baseline above, `node --test web/studio-core/tests/*.test.mjs`
passed 158 tests, including 61 new audit checks.
`node web/scripts/system-designs/validate.mjs` reported 20 interactive exercises
and zero reader-only cases.
