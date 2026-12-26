# Regional disaster recovery

## Clarifying answers

Browse can be stale for 15 minutes. Checkout must lose zero acknowledged orders after one regional failure and resume within ten minutes. Requests peak at 8,000/s. A secondary handles 5,000/s today.

## Basic answer

Separate browse from order writes. Commit each acknowledged order and payment intent through a majority of three full replicas in independent regions. A surviving majority elects a leader. Require a current term for writes and use order keys for downstream effects. Expect cross-region latency on the healthy path.

## Advanced answer

The secondary has a 3,000/s gap. Ten minutes at full demand leaves 1.8 million requests beyond its capacity. Provision spare capacity or negotiate explicit admission limits. An asynchronous backup is cheaper but permits acknowledged loss. A recovery target needs both data and serving capacity.

## Decision review

**The original region still serves some clients. Leadership wants immediate DNS failover. Is that enough?**

A routing change leaves old connections alive. Require a quorum and reject stale writers. If quorum is unavailable, keep checkout unavailable and preserve carts. Prioritize order lookup and reconciliation. Test a partition where the isolated side can still reach the payment provider. Use stable payment keys and reconcile uncertain calls.

### Prove it and own the outcome

Budget two minutes to detect, three to elect and verify, three to move traffic and two to validate. Measure from customer impact. Rehearse peak failover and failback with order-id comparisons. The incident commander can pause writes. Leadership funds spare capacity or changes the promise before launch.

### How would recovery from a bad deletion differ from regional loss?

Replication can copy an accidental deletion to every healthy replica. Restore a point-in-time copy in isolation, identify affected records and replay valid later changes before merging. Time that procedure separately from a regional failover.

## Principles

Explain where **replication lag** affects this decision using the [replication lag lesson](../principles/replication-lag.md). Which guarantee fails first if you remove that mechanism?
