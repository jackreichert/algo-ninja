# Event sourcing, used narrowly

[All principles](../principles.md)

The **ledger** of reserves and sales is the record. The count of prints left is the **fold** of that ledger, cached on the print's row. **Event sourcing** is a scalpel. A count you must be able to rebuild earns it. An album of photos does not need it.

## Using a ledger

You can rebuild the balance from the events, and an auditor can see why the number is what it is. You pay for a fold, for event versioning, and for a temptation to put every product fact in the ledger. A post, a like, and a profile photo become events you must upcast forever. Keep the ledger for the number that must rebuild. Keep the post as a row.

## Tools

There is no cloud product whose name means "event sourcing." The log is the tool.

### Amazon

DynamoDB items appended as ledger lines, or Kinesis and MSK as the log, with the balance cached on an account item written in the same transaction as the new line when you can. If the cache update is separate, the ledger wins and the cache is rebuildable.

A same-transaction line and balance help the read stay honest. It costs you a hot account row. That is the right cost for one account's money.

For example, reserves and sales are the ledger, in DynamoDB or Aurora, written with the cached count when one transaction can do both. Kinesis or MSK can carry a copy for another consumer. That copy stops being an audit when retention drops it. An album of photos stays a row.

### Google Cloud

Firestore or Spanner holds the lines. Pub/Sub is a poor only copy of a ledger because retention and replay are not the audit. If you publish, the database row is still the record. Bigtable can hold a high-rate ledger when the key is the account.

Spanner helps a line and a balance commit together. It costs you a stream of every UI event stuffed into the same ledger. Leave those out.

For example, Spanner or Firestore stores the lines and the cached balance in one commit. Pub/Sub can notify another system. It is a poor only copy of the ledger. UI events stay out of the ledger.

### Microsoft Azure

Azure SQL holds the lines and the cached balance in one transaction. Cosmos DB change feed projects a read model. Event Hubs can carry a copy for other consumers and should not be the only ledger unless retention and the consumer commit match an audit rule you wrote down.

SQL helps the accountant's rebuild. It costs you a table of events with no snapshot, so a rebuild reads ten years to show today's balance. Snapshot on a cadence. The events after the snapshot finish the fold.

For example, Azure SQL stores the lines and the cached balance in one transaction. Event Hubs can carry a copy. A snapshot on a cadence keeps a rebuild from reading the whole history to show today's balance.

### Why most products should not become a ledger

There is no cloud product that means "event sourcing." DynamoDB, Spanner, Firestore, or Azure SQL can store the lines and the cached balance. Kinesis, MSK, Pub/Sub, and Event Hubs can carry a copy. Pub/Sub is a poor only copy of a ledger: retention and a subscription are not an audit. If you publish, the database row remains the record.

You take on a ledger when the number must rebuild, which money does. You leave it for a post, a like, or a profile photo, because you will upcast those events forever and the row was enough. A same-transaction line and balance stay honest and make a hot account row. That cost is correct for one account's money. A rebuild that reads ten years to show today's balance needs a snapshot. Teams that put every UI event in the same ledger cannot query the account. Move the UI facts out. Keep the holds and the fills.

Next: [Build once](build-once.md)
