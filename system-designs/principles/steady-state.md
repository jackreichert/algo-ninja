# Steady state

[All principles](../principles.md)

Data and holds that are no longer true get deleted or ignored. A print reservation has an expiry. The read ignores it once the expiry has passed. A cleanup job deletes it later. Without the check on the read, the old reservations grow until that job becomes an incident.

## Using a **steady state**

The store stays the size of the live product, and a hold that expired stops affecting the sale. You pay for a rule. Delete too soon and you lose an audit or a retry. Delete too late and the table of dead holds becomes the hot path. Prefer a read that ignores expired rows, plus a background delete, so a late sweeper is not required for correctness. The conditional update remains what makes the hold true. The sweeper is housekeeping.

## Tools

### Amazon

DynamoDB TTL drops an expired item. S3 lifecycle expires an old artifact. SQS message retention caps a queue. A timeline table can keep a fixed number of rows per user and drop the oldest on write.

TTL helps because the write path does not have to delete. It costs you a TTL that is approximate. Selling the last print cannot wait for TTL to notice the hold expired. The read must check the expiry itself.

For example, an expired print reservation is ignored on the read because its expiry has passed. DynamoDB TTL deletes the item later. Selling the last print cannot wait for that delete. A capped album drops the oldest row on the write. SQS retention caps how long a forgotten message waits.

### Google Cloud

Firestore TTL, Cloud Storage lifecycle, and Pub/Sub retention drop what aged out. A query that filters `expires_at > now` keeps correctness when the delete is late.

A filter helps the sale. It costs you an index of every dead hold until TTL runs. That is acceptable. A scan of all holds on the buy path is not.

For example, a Firestore query filters expired offers, so a late TTL is still safe for the sale. A Cloud Storage lifecycle rule is housekeeping. The read is the check that the print is still free. An index of dead holds until TTL runs is acceptable. A scan of every hold on the buy path is the incident.

### Microsoft Azure

Cosmos DB TTL, Blob lifecycle management, and Service Bus default retention bound the pile. Azure SQL needs a delete job or a partition you can truncate, because a table does not forget rows by itself.

A scheduled delete helps SQL. It costs you a job that locks the live table. Delete in batches on the expiry index, and still filter expiry on the read.

For example, Cosmos TTL and Blob lifecycle bound the old pile. Azure SQL does not forget rows on its own. A batched delete on the expiry index runs after the read already ignores expired holds. Service Bus retention bounds a message nobody consumed.

### Why expiry on the read comes before the delete job

DynamoDB TTL, Firestore TTL, Cosmos TTL, S3 and Cloud Storage and Blob lifecycle, SQS and Pub/Sub and Service Bus retention all drop aged data, and several of them are approximate. Selling the last print cannot wait for TTL to notice the hold expired. The read filters `expires_at`. The delete is housekeeping so the table does not become the incident.

Azure SQL and Postgres do not forget rows. You add a batched delete on the expiry index. A job that locks the live table is worse than the growth. You leave a design with no steady state when the cleanup job itself is the outage: the timeline, the offers, and the dead holds were unbounded. Cap the timeline on write. Ignore expired holds on read. Then let TTL or the batch catch up. People turn TTL on and remove the filter because the product "deletes for them," and a held print sells twice in the gap.

Next: [Transactional outbox](transactional-outbox.md)
