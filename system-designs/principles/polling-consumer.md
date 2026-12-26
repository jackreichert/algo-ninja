# Polling consumer

[All principles](../principles.md)

The client asks on a timer. A **push** is only a hint that something changed. A phone asks for the next shipment scans. A missed "something changed" signal is repaired by the next ask.

## Using a **polling consumer**

The client heals a missed push by asking again, and the source of truth stays the store the client reads. You pay for empty polls and for staleness between polls. A short interval loads the server when nothing changed. A long interval leaves the user looking at an old cursor. Push can tell the client to poll now. Push cannot be the only copy of the change.

## Tools

### Object and database cursors

Amazon S3, Google Cloud Storage, and Azure Blob Storage list objects with a continuation token. Amazon DynamoDB and Google Cloud Bigtable queries return a page token. Azure Cosmos DB continues a query the same way. The client stores the token and asks for the next page.

A cursor helps when the client can resume after a dropped connection. It costs you a token you must not treat as a wall-clock time. A list that is mutating still needs the keyset rule.

For example, the phone stores the continuation token and asks for the next page of shipment scans. A dropped connection resumes at that token. The client repairs a missed page by asking again.

### Change feeds you pull

DynamoDB Streams and Kinesis, Google Cloud Pub/Sub pull, and Azure Cosmos DB change feed or Service Bus pull are clients that ask for the next records.

Pull helps when the consumer wants to control its rate. It costs you a client that must run. A push subscription hides that loop and brings it back as a retry when your handler is down.

For example, a client pulls the next DynamoDB stream records, or the next Cosmos change feed page, when it is ready. The cursor belongs to the client. The next page exists without a poke.

### Push as a hint

SNS, Pub/Sub push, and Event Grid can poke a client. The phone still asks for the cursor afterward.

The hint helps when you want a quiet client to wake. It costs you a design that breaks when the poke is lost. The next pull is the repair.

For example, SNS or Event Grid can say the cursor moved. The phone still asks for the cursor and lists the scans. A lost poke is repaired by that ask.

### Why you stop trusting the poke

A push from SNS, Pub/Sub, or Event Grid is a hint that the cursor moved. You leave a push-only design when a missed poke becomes a missing scan. The phone asks for the cursor, and the push only shortens the wait. You leave a tight poll when the empty polls are the load. Then the poke is worth adding, and the poll stays as the repair, on a slower timer.

S3, Cloud Storage, and Blob list calls are the cursor when the source of truth is objects. DynamoDB, Bigtable, Firestore, and Cosmos page tokens are the cursor when it is rows. You leave the list API for a change feed (DynamoDB Streams, Pub/Sub pull, Cosmos change feed) when most polls are empty and you still cannot tolerate the gap. You leave the change feed and go back to a cursor when the feed expires and a client that was offline for the retention window must catch up from the store itself. The feed is not a second copy of the bytes. The store is.

Next: [Idempotent receiver](idempotent-receiver.md)
