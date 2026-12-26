# Idempotent receiver

[All principles](../principles.md)

The network delivers **at least once**. **Exactly-once** is at-least-once plus a dedupe you build. The receiver stores an **idempotency key** and treats a repeat as the same operation.

A preview retry, a second tap on Save for the same caption, and a payment callback that arrives twice are all this pattern. The photo id, or the payment id, is the key. The second delivery returns the first result.

## Using an **idempotent receiver**

A retry is safe, and a timeout that actually succeeded does not apply the effect twice. You pay for a stored key and for a rule about what "the same operation" means. A key with no stored result forces the caller to guess. A key that expires too soon accepts a late duplicate as new work. Store the key and the outcome in the same transaction as the effect.

## Tools

The broker's dedupe window is not this pattern. SQS FIFO deduplication, Service Bus duplicate detection, and a Pub/Sub exactly-once subscription cover a short transport window. The business key still lives in your store.

### Amazon DynamoDB

A conditional put on the idempotency key wins once. The item holds the response you will replay.

It helps when the key and the effect share a partition you can write atomically. It costs you a key design: a key that is only the user id collapses distinct operations.

For example, a payment retry stores the idempotency key with the charge result. The second call finds the key and returns the first result.

### Google Cloud Firestore and Spanner

A transaction that creates the key document, or a Spanner row insert that conflicts on the key, commits once.

It helps when the rest of the write is in the same database. It costs you a transaction that also talks to a second system. That second call belongs in a saga or an outbox, after the key exists.

For example, a caption save creates the key once, in the same transaction as the caption. The retry finds the key and does not write a second caption.

### Azure Cosmos DB and Azure SQL

Cosmos rejects a second create of the same id, and an etag guards an update. Azure SQL uses a unique constraint on the key.

A unique key helps because the database, not the process, decides the race. It costs you a replay path: the loser of the race must read the winner's stored result and return that, not a fresh error to the user who is retrying.

For example, the payment callback's id is a unique key. The second delivery reads the first result and returns it.

### Why the broker's dedupe window is not enough

SQS FIFO deduplication, Service Bus duplicate detection, and a Pub/Sub exactly-once subscription cover a short transport retry. They forget the key. A client that times out, waits six minutes, and retries will charge twice on a five-minute window. The move off the broker feature is a key stored with the effect: a DynamoDB conditional put, a Firestore or Spanner transaction, a Cosmos create, or a unique row in Azure SQL. The loser reads the winner's stored result and returns that.

You leave the database key and lean on the broker only for traffic that is truly a duplicate send of the same id inside the window, such as a producer retrying a publish. Money, a seat, and a trade do not qualify. You leave a single-region conditional write for a saga when the effect is in a second system. The key still commits first, in your database. The second system sees the same key on every retry.

Next: [Dead letter channel](dead-letter.md)
