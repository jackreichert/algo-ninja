# Principles

Read these lessons in order. Then open a case and try it. Point at a box in your drawing and say the name. If you cannot say which box, you do not have the principle yet. Each `answers.md` ends with the names that design uses.

Several names come from [Mithril](https://github.com/jackreichert/mithril). A page there is how that framework uses a book. The book is the authority for what the book said. [Enterprise Integration Patterns](https://github.com/jackreichert/mithril/blob/main/Resources/Books/Domain-Systems-Design/38-Enterprise-Integration-Patterns.md) is the vocabulary for queues. [Release It!](https://github.com/jackreichert/mithril/blob/main/Resources/Books/Domain-Systems-Design/13-Release-It.md) is the vocabulary for failure, load, and shipping health. [Theme 15](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/15-Distributed-Systems.md) and [Theme 16](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/16-Persistence.md) are the vocabulary for data. [Theme 14](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/14-Delivery.md) is the vocabulary for shipping.

Each lesson says when the mechanism helps, what it costs, and which service Amazon Web Services, Google Cloud, and Microsoft Azure sell for it. The tool sections also say why a team leaves one service for the next, such as a task queue for a retained log. A library or a database feature is named when that is the tool people actually run. The wording here is original.

Start with [Queue](principles/queue.md). The last lesson links to the first case.

A term is bold the first time its lesson uses it. The list is in Terms, at the end of this page. Each tool section ends with a case. The cases are a photo pipeline and a print shop, so a lesson does not walk through a practice question.

## Queues and messages

- [Queue](principles/queue.md)
- [Point-to-point channel](principles/point-to-point.md)
- [Competing consumers](principles/competing-consumers.md)
- [Publish-subscribe](principles/publish-subscribe.md)
- [Polling consumer](principles/polling-consumer.md)
- [Idempotent receiver](principles/idempotent-receiver.md)
- [Dead letter channel](principles/dead-letter.md)
- [Claim check](principles/claim-check.md)
- [Correlation identifier](principles/correlation-id.md)

## Failure and load

- [Timeout means ambiguity](principles/timeout.md)
- [Circuit breaker](principles/circuit-breaker.md)
- [Bulkhead](principles/bulkhead.md)
- [Back pressure](principles/back-pressure.md)
- [Shed load](principles/shed-load.md)
- [Governor](principles/governor.md)
- [Fail fast](principles/fail-fast.md)
- [Dogpile](principles/dogpile.md)
- [Load spreading](principles/load-spreading.md)

## Data

- [Partitioning and hot keys](principles/partitioning.md)
- [Write path and read path](principles/write-path-read-path.md)
- [Replication lag](principles/replication-lag.md)
- [Logical order](principles/logical-order.md)
- [Optimistic offline lock](principles/optimistic-lock.md)
- [Pessimistic offline lock](principles/pessimistic-lock.md)
- [Lost update](principles/lost-update.md)
- [Keyset pagination](principles/keyset-pagination.md)
- [Percentiles](principles/percentiles.md)
- [Derived data](principles/derived-data.md)
- [Saga](principles/saga.md)
- [Event sourcing, used narrowly](principles/event-sourcing.md)

## Shipping

- [Build once](principles/build-once.md)
- [Canary and rolling deploy](principles/canary.md)
- [Feature flag](principles/feature-flag.md)
- [Control plane](principles/control-plane.md)
- [Handshaking](principles/handshaking.md)
- [Steady state](principles/steady-state.md)

## Taking responsibility for a change

- [Transactional outbox](principles/transactional-outbox.md), then [notifications](16-notifications/question.md)
- [Fencing](principles/fencing.md), then [tenant migration](19-tenant-migration/question.md)
- [Recovery objectives](principles/recovery-objectives.md), then [regional recovery](20-regional-recovery/question.md)
- [Backlog recovery](principles/backlog-recovery.md), then [the runner](01-algoexpert/question.md)

## Terms

A term is bold the first time its lesson uses it. This list is those words.

### Queues and messages

[Queue](principles/queue.md)

- **channel**. The path a message waits on.
- **producer**. The caller that appends a message.
- **message**. The record on the channel.
- **consumer**. The worker that takes a message later.
- **task queue**. A channel that deletes the message when the work succeeds.
- **log**. A channel that keeps the record. Each reader moves through it alone.
- **visibility timeout**. How long a task queue hides a message after a worker receives it.
- **offset**. Where a reader has reached in a log. A page offset, below, is a different word.
- **consumer group**. Readers that share one offset and split the partitions.
- **partition**. One ordered slice of a log or a table.
- **retention**. How long a log keeps the bytes.
- **compaction**. The log keeps only the latest record for a key.

[Point-to-point channel](principles/point-to-point.md)

- **point-to-point**. One consumer gets each message. A second consumer in the same group does not.

[Competing consumers](principles/competing-consumers.md)

- **competing consumers**. Several workers pull from one point-to-point channel.
- **lease**. The channel hides a message until the lease expires, then offers it again.

[Publish-subscribe](principles/publish-subscribe.md)

- **publish-subscribe**. Every subscriber gets a copy. The owner still writes the message once.
- **subscriber**. A reader with its own copy. A slow one must not stall the others.

[Polling consumer](principles/polling-consumer.md)

- **polling consumer**. The client asks on a timer.
- **push**. A hint that something changed. The next pull is the source.

[Idempotent receiver](principles/idempotent-receiver.md)

- **at least once**. The network may deliver a message more than once.
- **exactly-once**. At least once, plus a dedupe you build. The broker's short window is not this.
- **idempotency key**. The identity the receiver stores so a repeat is the same operation.
- **idempotent receiver**. The worker that stores that key and the outcome together.

[Dead letter channel](principles/dead-letter.md)

- **side channel**. Where a message goes after every attempt fails, so the main channel can move.
- **poison message**. A message that fails every time it is tried.
- **dead letter**. That side channel. Count it. A pile nobody reads is data loss with an extra name.

[Claim check](principles/claim-check.md)

- **token**. The name in the message. The heavy bytes live somewhere else.
- **claim check**. Write the bytes first, then the message that names them.

[Correlation identifier](principles/correlation-id.md)

- **correlation id**. The name an asynchronous reply uses to find its request. One id per operation, not per user.

### Failure and load

[Timeout means ambiguity](principles/timeout.md)

- **deadline**. When the caller stops waiting.
- **timeout**. The deadline fired. The call may have succeeded, failed, or still be running.

[Circuit breaker](principles/circuit-breaker.md)

- **circuit breaker**. Stop calling a dependency that has failed past a threshold. Probe again later.

[Bulkhead](principles/bulkhead.md)

- **bulkhead**. One pool of threads, connections, or workers per kind of work.

[Back pressure](principles/back-pressure.md)

- **back pressure**. The previous stage slows or refuses because the next stage is full.

[Shed load](principles/shed-load.md)

- **load shedding**. Refuse work you cannot do, and keep doing the work you can.

[Governor](principles/governor.md)

- **governor**. A rate limit on an operation that gets dangerous when it is fast.

[Fail fast](principles/fail-fast.md)

- **fail fast**. Return the error when you already know the call will fail.

[Dogpile](principles/dogpile.md)

- **stampede**. Many retries, or many cache misses, at the same moment.
- **jitter**. Spread those retries so they do not land together.

[Load spreading](principles/load-spreading.md)

- **load balancer**. The part of the path that sends a request to a healthy machine.
- **round robin**. The next request goes to the next healthy machine. Safe when the process is stateless.
- **consistent hashing**. On a rebalance, only the keys whose owner changed have to move.
- **hot key**. One key that lands on one machine and caps it.

### Data

[Partitioning and hot keys](principles/partitioning.md)

- **hash**. Split by a hash of the key for even spread and point lookups.
- **range**. Split by key order when you want a sorted scan.

[Write path and read path](principles/write-path-read-path.md)

- **LSM tree**. Accepts sequential writes and merges them in the background.
- **B-tree**. Stays sorted, so a range or a point read is cheap.
- **write path**. The store that takes the insert.
- **read path**. The store shaped for the lookup. It can lag the write path. Say how fresh it is.

[Replication lag](principles/replication-lag.md)

- **replica**. A copy behind its primary.
- **primary**. The copy a read uses when it cannot be stale.
- **replication lag**. How far the replica is behind. A product page can use it. A seat, a vote, and a balance cannot.

[Logical order](principles/logical-order.md)

- **sequence number**. An order assigned by one owner. A timestamp is a display field.
- **version**. The number a later write must still match.

[Optimistic offline lock](principles/optimistic-lock.md)

- **optimistic lock**. Read a version, edit, and save only if that version is still current.

[Pessimistic offline lock](principles/pessimistic-lock.md)

- **pessimistic lock**. Reserve the row before the slow step, and release it if the person walks away.
- **conditional update**. The write that takes the row only if it is still free or expired.

[Lost update](principles/lost-update.md)

- **conditional write**. The same kind of check on a stock row. One of the two writers matches zero rows.
- **lost update**. Both writers read the same value and both write. One overwrites the other.

[Keyset pagination](principles/keyset-pagination.md)

- **keyset**. The next page asks for rows after the last item's sort key.
- **cursor**. That key, sent back by the client. Append the id so ties do not skip.
- **offset**. Skipping the first N rows. This is not a log offset. The head of the list moves, and rows repeat or disappear.

[Percentiles](principles/percentiles.md)

- **tail**. What a slow person feels.
- **p95** and **p99**. The tail as a number. An average hides it.

[Derived data](principles/derived-data.md)

- **source of truth**. The record that wins when the copy disagrees.
- **derived data**. A value computed from that record and stored for reading. It is rebuildable.

[Saga](principles/saga.md)

- **compensating step**. The undo when a later step fails.
- **distributed transaction**. The tool this pattern refuses. The remote side will not enlist.
- **saga**. Do the local step, then the remote step, and keep the compensating step.

[Event sourcing, used narrowly](principles/event-sourcing.md)

- **ledger**. The record of holds and fills.
- **fold**. The balance, computed from the ledger and cached on the row.
- **event sourcing**. The ledger is the record. Use it when you must be able to rebuild the number.

### Shipping

[Build once](principles/build-once.md)

- **artifact**. The binary you tested, stored by hash. Rebuilding per region creates a second one.

[Canary and rolling deploy](principles/canary.md)

- **rollback**. Point the fleet at the previous artifact id. It does not rebuild.
- **canary**. A slice of the fleet on the new build. Old and new run at the same time.

[Feature flag](principles/feature-flag.md)

- **flag**. Turns a behavior on for a slice of traffic inside a binary that is already running.

[Control plane](principles/control-plane.md)

- **controller**. The one writer that holds the lease.
- **desired id**. The artifact a slice should be running. Agents pull it.
- **generation**. A number that goes up when a new owner takes over. A stale write is rejected.
- **data plane**. The machines serving users. They keep the last good id while the control plane is down.

[Handshaking](principles/handshaking.md)

- **handshaking**. The rollout waits until the machine says it can serve.
- **ready**. This process can serve the traffic you are about to send.
- **liveness**. Restart this process. It is not the ready check.

[Steady state](principles/steady-state.md)

- **steady state**. Data and holds that are no longer true get deleted or ignored.

### Taking responsibility for a change

[Transactional outbox](principles/transactional-outbox.md)

- **relay**. The process that sends the outbox row after the commit, then marks it sent.
- **outbox**. The pending message written in the same local transaction as the business change.

[Fencing](principles/fencing.md)

- **fence**. The destination rejects a write whose generation is stale. The old worker checking its own lease is not a fence.

[Recovery objectives](principles/recovery-objectives.md)

- **recovery time objective**. How long the interruption may last, including the time to notice and to serve again.
- **recovery point objective**. How much committed data, in time, you can lose.

[Backlog recovery](principles/backlog-recovery.md)

- **backlog**. How much work is waiting, B.
- **service rate**. How fast it is finished, S.
- **drain time**. B / (S − A) while the service rate is above the arrivals. Otherwise it does not drain.
