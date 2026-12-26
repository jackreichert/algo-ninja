# A live tenant migration

## Clarifying answers

20 TB of tenant data, 100 MB/s available for snapshot copy, 8 MB/s of concurrent changes and a 30-second write pause per tenant. Cross-tenant reports can lag. A single tenant fits a shard.

## Basic answer

Keep the source authoritative. Take a consistent snapshot with a change-log position and retain subsequent changes. Copy by tenant, then replay ordered changes including deletes using source versions. Route reports to a separate projection. Compare row counts, content hashes and business totals at the same position.

## Advanced answer

At decimal units the snapshot takes 200,000 seconds, about 56 hours. Roughly 1.6 TB of changes accumulate if replay waits. At 20 MB/s replay and 8 MB/s incoming, catch-up takes another 37 hours. Retain the log through catch-up plus restart margin, or migrate smaller cohorts.

## Decision review

**An old client writes directly to the source after the first tenant moves. Can you flip routing back?**

Fence source writes at the database before promotion, drain in-flight transactions, replay to the final position, verify parity, then publish a new routing generation. Abort before promotion if the pause budget expires. If a bypass already wrote, freeze that tenant and reconcile divergent records. Routing alone cannot merge histories.

### Prove it and own the outcome

Start with an internal tenant. Before target writes, rollback can reopen the source. After target writes, require verified reverse replication and a new fence or repair forward. The platform team owns tooling. Client teams must retire direct access. Fund dual operation until the last rollback window closes.

Interviewers use two names here. A strangler retires the old path one tenant at a time. A dual-write sends each new request to both stores. This cutover is a strangler. The source stays authoritative until the fence. The target catches up from the change log. Direct access for that tenant ends when its rollback window closes.

### What would force a tenant to stay on the original database?

Cross-tenant operations that require one atomic transaction can make independent migration unsafe. Move a tightly coupled group together or retain the shared database until the product accepts a different consistency boundary.

## Principles

Explain where **logical order** affects this decision using the [logical order lesson](../principles/logical-order.md). Which guarantee fails first if you remove that mechanism?
