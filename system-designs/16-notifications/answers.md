# A notification platform

## Clarifying answers

A campaign targets 3 million recipients in 30 minutes. The provider accepts 2,000 requests/s. Reserve 500/s for transactional traffic with a 30-second acceptance target. Assume one channel per recipient.

## Basic answer

Accept an intent keyed by tenant, event, recipient and channel. Commit it with an outbox entry. Separate urgent and bulk queues feed workers with independent provider budgets. Check current preferences and expiry immediately before dispatch. Record provider id and callbacks separately from user receipt. A send that fails a fixed number of attempts leaves the urgent queue for a dead-letter channel. Messaging owns that channel and any replay. A poison message does not stay at the head of the urgent queue.

## Advanced answer

Bulk needs about 1,667/s but has 1,500/s. Only 2.7 million fit. Ask marketing to extend to at least 34 minutes before retries, reduce the audience or buy capacity. An unbounded queue merely conceals a missed deadline.

## Decision review

**A provider times out after accepting some sends. A second vendor offers immediate capacity. Should you fail over the whole batch?**

Route untouched work to the second vendor after validating templates and suppression rules. For uncertain sends, query the first vendor or retry under its deduplication contract. A local id cannot deduplicate across vendors. Drop expired campaigns and make the duplicate-versus-delay decision explicit for urgent messages.

### Prove it and own the outcome

Run one tenant in shadow mode without sending. Compare suppression counts, then canary a small live group. Inject a timeout after acceptance and an opt-out during retry. Messaging owns queue age. Marketing owns campaign deadlines. Pause bulk on any consent violation or rising urgent age.

### Would you build routing or buy a managed service?

Buy basic transport when one vendor meets delivery and consent requirements. Keep intent identity, preferences and priority policy under product control. Build custom routing only when measured outage losses or negotiated volume savings justify maintaining adapters and an on-call rotation.

## Principles

Explain where **timeout means ambiguity** affects this decision using the [timeout lesson](../principles/timeout.md). Which guarantee fails first if you remove that mechanism?
