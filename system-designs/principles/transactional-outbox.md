# Transactional outbox

[All principles](../principles.md)

Write the business change and a pending message in one local transaction. A **relay** can crash after sending but before marking the message sent. The receiver still needs a stable identity and atomic duplicate handling. Trace that crash in [notifications](../16-notifications/question.md).

The caption row and a pending "tell the album" row commit together. A relay publishes after that commit. A publish that runs before the commit can announce a caption that was rolled back.

## Using an **outbox**

The database commit and the intent to publish succeed or fail together, so you do not publish a message for a row that rolled back, and you do not commit a row whose message you then forget. You pay for a relay. It will send at least once. The receiver dedupes. A relay that marks the row sent before the broker accepts it will lose the message. Mark it sent after the broker accepts, and accept that a crash in between sends it twice.

## Tools

### Amazon

The outbox rows live in DynamoDB or Aurora, in the same transaction as the business write. DynamoDB Streams or a worker scanning Aurora is the relay. SNS, SQS, or EventBridge is the bus. A stream off the outbox table is a relay you do not have to schedule.

A stream helps because the commit is the trigger. It costs you a stream consumer that is still at-least-once. The album listener keeps the idempotency key.

For example, the caption row and the pending message commit together in DynamoDB or Aurora. A stream or a worker relays to SNS or SQS. A crash after the broker accepts, and before the row is marked sent, delivers twice. The receiver's idempotency key covers that second delivery.

### Google Cloud

The outbox is a Spanner or Cloud SQL row committed with the change. Datastream or a transactional poll is the relay. Pub/Sub is the bus. A Pub/Sub publish inside the request, before the commit returns, is the bug this pattern replaces.

Datastream helps when the database log is the source. It costs you a publish you also do in the application "just in case." Then you have two copies and no single outbox. Pick one.

For example, the caption change and the pending row commit in Spanner or Cloud SQL. Datastream or a poll relays to Pub/Sub. A publish inside the request, before the commit returns, can leave a message for a caption that rolled back.

### Microsoft Azure

The outbox is an Azure SQL row in the same transaction. A worker or a change-data tool publishes to Service Bus. Cosmos DB transactional batch can write the business document and the outbox document when they share a partition key.

A batch helps when the key matches. It costs you an outbox in a different partition, which a batch cannot cover. Then Azure SQL, or a single Cosmos partition you chose on purpose, holds both.

For example, Azure SQL commits the order row and the outbox row together. A worker publishes to Service Bus and then marks the row sent. A Cosmos batch can write both documents when they share a partition key.

### Why a publish before commit keeps coming back

The bug is a message sent and then a transaction rolled back, or a row committed and the publish lost. The outbox row commits with the business change in DynamoDB, Aurora, Spanner, Cloud SQL, Azure SQL, or a Cosmos transactional batch that shares a partition key. A batch cannot cover a second partition. If the key will not match, use SQL, or choose the partition so both documents live on it.

DynamoDB Streams, Datastream, or a poll of the outbox is the relay. SNS, SQS, EventBridge, Pub/Sub, and Service Bus are the bus. Mark the row sent after the broker accepts, and accept a crash that sends twice. The receiver's idempotency key is the other half. You leave an in-request publish for the outbox after the first ghost message. You leave a second "just in case" publish beside Datastream after you have two copies and no single source. One relay. People who move the outbox into Kafka as the only record have skipped the local transaction. The database commit is the point. The log is what the relay writes to.

Next: [Fencing](fencing.md)
