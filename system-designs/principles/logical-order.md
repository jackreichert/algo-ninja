# Logical order

[All principles](../principles.md)

Wall clocks jump and disagree. Order comes from a **sequence number** or a **version**, assigned by one owner. Each shipment's scans get the next number from that shipment. A timestamp is a display field.

## Using logical order

One owner gives every event in a scope a number, so a client can order them and detect a gap. You pay for that owner. A sequence for a whole product becomes a hot key. Scope it: one channel, one account, one document. Clocks remain useful on a dashboard. They are a bad merge rule for two writers.

## Tools

### Amazon

A DynamoDB item with a conditional version, an Aurora sequence owned by one row, or a Kinesis shard sequence gives the order. SQS standard queues do not. SQS FIFO orders inside one message group, and that group is the owner.

A per-shipment counter helps the scan history. It costs you a row everyone on that shipment writes. That is acceptable when the shipment is the scope and terrible when the scope is "the whole shop."

For example, a shipment's sequence is a counter in one DynamoDB row, or an Aurora sequence owned by that shipment. A timestamp is what you show the user. A sequence for the whole shop is a hot key.

### Google Cloud

Firestore transactions bump a version. Spanner's TrueTime orders commits, and you can still keep an application sequence when the user-visible order is per channel rather than per database. Pub/Sub ordering keys order one key and do not number it for you. Store the number.

Spanner helps when commit order is the order you mean. It costs you a design that shows a message in commit order across channels and surprises a user who wanted per-channel order. Keep the sequence in the channel.

For example, one Firestore document per shipment assigns the number. Spanner can order commits across the database, and the user still wants the shipment's number. Pub/Sub ordering keys keep one key in order. They do not assign the number. Store it.

### Microsoft Azure

Cosmos DB etags and a session token, an Azure SQL sequence, and Service Bus sessions order one scope. Event Hubs offsets order one partition. The partition is the owner, so the key you hashed decides the scope.

An offset helps inside one partition. It costs you a global order Event Hubs will not give you. Do not sort two partitions by the publisher's clock and call it the sequence.

For example, one Cosmos document, or an Azure SQL sequence, numbers a shipment. Event Hubs can keep that shipment in order when the shipment hashes to one partition. Scans on two partitions are two orders.

### Why a timestamp loses to a sequence

SQS standard, an unordered Pub/Sub subscription, and two Event Hubs partitions will not give you one order. Wall clocks will not either. You add a sequence owned by one scope: a DynamoDB or Aurora counter per channel, a Firestore transaction, a Service Bus session, an Event Hubs partition you chose because the key hashed there. A per-shipment number is the shape. A shop-wide sequence is a hot key. Scope it down before you buy a stronger database to make the hot key faster.

Spanner's commit order is real, and it is still the wrong order when the user wanted per-channel order rather than global commit order. Keep the application sequence. You leave FIFO or a session for a log partition when the rate of many keys no longer fits one locked group. You leave the log's partition offset as your only order when you needed a number the client can detect a gap in. Offsets gap when you compact or when you skip a poison record. A sequence you assign does not.

Next: [Optimistic offline lock](optimistic-lock.md)
