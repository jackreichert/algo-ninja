# System design practice

Twenty cases, in study order. Each folder adds one difficulty. The last three are decisions about a system that is already running. Scenarios and planning numbers are exercises. They describe hypothetical designs.

The folder number is the place in this course. Product topics here also appear in [SystemsExpert](https://www.algoexpert.io/systems/questions), [Hello Interview's practice catalog](https://www.hellointerview.com/practice/system-design), and [Alex Xu's System Design Interview course](https://bytebytego.com/courses/system-design-interview). The wording and the planning numbers in this course are original. A product prompt is one vague line, six questions, and about 45 minutes. An operational prompt says to sketch first, then asks three or four questions about the owner and the customer. The operational prompts are 10, 15, 16, 17, 19, and 20.

## How the course builds

### 01–03. One service and one write

01 turns a request into a job. The client key is stored before the work runs, and a retry uses that key.

02 is many people writing one hot row. The score is derived. Pages use a keyset.

03 is a read model that lags the catalog. A short prefix is a hot key. The change log and the served list are different stores.

### 04–06. A view other people read

04 fans a post out into timelines, and merges a celebrity on read.

05 is a private deck that can be briefly wrong. A swipe locks both people and applies once.

06 gives each channel a sequence. A client that sees a gap replays. Twitch chat, in 09, reuses that log.

### 07–09. Bytes off the request

07 names each chunk by the hash of its bytes. The API keeps a claim check. Sync compares the client's tree of hashes with the snapshot.

08 places a title's bytes on a CDN and warms a premiere so the first crowd does not stampede the origin.

09 runs live video and chat as two paths. Chat can drop work. Video does not wait on chat.

### 10–14. A number, or a scarce thing

10 is the first number that becomes a bill. Live unique viewers are a sketch. The daily close sums versioned shard totals.

11 holds nights on a listing. Search can be stale. The hold is the truth.

12 holds a driver in one city. The offer can expire while the car is moving.

13 holds stock on two shards through a payment that may still be in flight.

14 holds cash while a venue you do not run may already have filled the order. The client key is stored before the first venue call. A retry reads that row.

### 15–17. A platform other teams call

15 is a shared budget. One tenant, and one region, can take the whole allowance.

16 keeps a campaign off the password-reset path. A poison message leaves the urgent queue for a dead-letter channel.

17 answers whether a known caller may act. Login, including single sign-on, answers who they are.

### 18–20. A system that is already running

18 moves a slice of machines onto one artifact. Rollback flips that slice's pointer. A feature flag stops new behavior when the schema has moved and the old binary cannot read the new rows. One leased controller writes the desired id.

19 moves one tenant at a time while both versions still receive traffic. The source stays authoritative until a fence. After the new store has accepted writes, repair goes forward.

20 decides what stays down when a region is gone. A DNS change leaves the question of whether the old writer has stopped.

## Choose a practice path

Same cases, in this course's order. Repeat one case from all three perspectives. At every level, be ready to trace one request down to its durable state.

| Focus | Start here | Bring to the review |
|---|---|---|
| Staff | 02 Reddit → 11 Airbnb → 12 Uber → 15 rate limiter | Trace a contested write. Explain the invariant, load limit and recovery test. |
| Principal | 06 Slack → 13 Amazon → 17 authorization → 19 tenant migration | Draw ownership boundaries and the transition from today's system. Explain how two versions coexist. |
| VP engineering | 08 Netflix → 16 notifications → 18 deploy → 20 regional recovery | Decide what to fund, defer or stop. Quantify exposure and give someone authority to halt the change. |

## Run a session

Product sheets plan on about 45 minutes. Operational sheets use the same five moves. Twenty-five minutes is enough when the decision is already a number, an owner, and a customer impact.

1. Read only the opening prompt. Ask your own questions, then compare with the supplied questions. Read only the clarifying answers.
2. Define one customer promise and one condition that must never occur. Estimate peak demand with units. Draw the simplest credible design.
3. Compare two viable options under the same assumptions. Trace one successful request and one retry after a lost acknowledgment.
4. Reveal the decision round. Make a call before looking at the worked review. Name a cost, a losing constituency and a condition that would reverse the call.
5. Deliver a two-minute recommendation. Compare the answer, [score your reasoning](review.md) and repeat the weakest part with a changed assumption.

Read the [principles](principles.md) before the first case. Each lesson is one mechanism: when it helps, what it costs, and the service each major cloud sells for it. A different architecture can earn full credit. The test is whether the evidence supports the promises.

## Questions

| Id | Question | Principles this one is for |
|---|---|---|
| 01 | [Design AlgoExpert](01-algoexpert/question.md) | Round robin, queue, competing consumers, bulkhead |
| 02 | [Design The Reddit API](02-reddit-api/question.md) | Keyset pages, hot key, derived score |
| 03 | [Design typeahead](03-typeahead/question.md) | Derived list, hot prefix, write path and read path |
| 04 | [Design Facebook News Feed](04-news-feed/question.md) | Fan-out queue, claim check, hot key |
| 05 | [Design Tinder](05-tinder/question.md) | Derived deck, governor, idempotent swipe |
| 06 | [Design Slack](06-slack/question.md) | Sequence numbers, publish-subscribe, shed load |
| 07 | [Design Google Drive](07-google-drive/question.md) | Claim check, chunk hashes, optimistic lock |
| 08 | [Design Netflix](08-netflix/question.md) | Derived data, dogpile, shed load |
| 09 | [Design Twitch](09-twitch/question.md) | Two-step fan-out, back pressure, bulkhead |
| 10 | [Ad click aggregation](10-click-aggregation/question.md) | Live sketch, daily close, derived data |
| 11 | [Design Airbnb](11-airbnb/question.md) | Pessimistic hold, stale search index |
| 12 | [Design Uber](12-uber/question.md) | Hash by city, reservation, back pressure |
| 13 | [Design Amazon](13-amazon/question.md) | Lost update, hold through payment, hot key |
| 14 | [Design A Stockbroker](14-stockbroker/question.md) | Key before the venue call, saga, timeout ambiguity |
| 15 | [A shared API rate limiter](15-rate-limiter/question.md) | Partitioning and hot keys |
| 16 | [A notification platform](16-notifications/question.md) | Timeout means ambiguity, dead letter |
| 17 | [Shared authorization across products](17-authorization/question.md) | Identity and permission, replication lag |
| 18 | [Design A Code-Deployment System](18-code-deployment/question.md) | Canary, feature flag, leased control plane |
| 19 | [A live tenant migration](19-tenant-migration/question.md) | Strangler, fencing, logical order |
| 20 | [Regional disaster recovery](20-regional-recovery/question.md) | Replication lag, recovery objectives |

## Coverage and interview context

[Atlassian's engineering interview guide](https://www.atlassian.com/company/careers/resources/interviewing/engineering) discusses cost, reliability, collaboration and changing constraints. [Hello Interview's practice catalog](https://www.hellointerview.com/practice/system-design) includes a news feed, Tinder, a rate limiter, Uber, a notification system, and ad click aggregation. These sources informed the practice mix. They do not predict a specific employer's questions. [Alex Xu's System Design Interview course](https://bytebytego.com/courses/system-design-interview) also publishes a rate limiter, a notification system, a news feed, a chat system, search autocomplete, YouTube, Google Drive, ad click aggregation, a hotel reservation system, and a stock exchange.

For a role-specific extra round, adapt 11 to ticket sales with concentrated demand, or adapt 01 to a distributed job scheduler with recurring jobs. For an executive interview, bring a real decision you later reversed and explain what you missed.
