# Lost update

[All principles](../principles.md)

Two transactions read a stock of 1 and both write 0. Two people ordering the last print is that race. The **conditional write** (`update ... where stock >= quantity`) makes one of them match zero rows. A lock around the same check does the same job. Say which one you are using.

## Using a lost-update guard

One of the two writers loses clearly, and the stock does not go negative. You pay for a retry on the loser and for a condition you must not forget on every writer. A read-modify-write in the application, without a condition or a lock, keeps the bug. A lock works inside one database transaction and does not work across a call to an external payment API unless you hold a row with an expiry instead.

## Tools

### Amazon

DynamoDB `attribute_not_exists` or a condition on the stock number. Aurora and RDS `update ... where stock >= ?`. A transaction isolation level of repeatable read or serializable is the lock form.

A condition helps because it is one round trip and fails cleanly. It costs you a caller that treats zero rows updated as a generic 500 and retries the same write forever. Zero rows is "someone else took it."

For example, two people order the last print. Both read stock 1 and both try to write 0. The DynamoDB condition, or `update ... where stock >= ?`, makes one of them match zero rows. Zero rows means someone else took the print.

### Google Cloud

Firestore transactions retry the read and the write. Spanner read-write transactions lock the row. A blind update without a check is the bug in either product.

A transaction helps when the new value depends on the old one. It costs you a hot row: every buyer serializes on the last unit. That is the correct cost of the last unit. Do not remove the condition to make it faster.

For example, a Firestore or Spanner transaction reads the stock and writes the new value together. A blind update that skips the check lets both buyers write 0.

### Microsoft Azure

Cosmos DB patch with a condition, or an etag. Azure SQL `update ... where stock >= ?` or `serializable`. A stored procedure that reads then writes without a predicate still loses the update.

The predicate helps the database do the compare. It costs you an ORM that writes every column it read and drops the predicate. Look at the SQL the ORM sent.

For example, a Cosmos patch with a condition, or Azure SQL `where stock >= ?`, keeps the stock from going negative. An ORM that drops the predicate writes both zeros. Look at the SQL it sent.

### Why the read-modify-write has to move into the database

Two transactions read stock 1 and both write 0 when the compare happens in the process. DynamoDB conditions, Firestore and Spanner transactions, Cosmos patches, and `update ... where stock >= ?` on Aurora, Cloud SQL, or Azure SQL make one writer match zero rows. Zero rows means someone else took it. A 500 and a blind retry writes the wrong number or loops.

Serializable isolation is the lock form of the same guard. It costs you waiting on a hot row. That wait is correct for the last unit. Removing the predicate to make the ORM's update succeed is the move backward. Look at the SQL. A condition does not cross a call to an external charger. Hold a row with an expiry across that call, or the **lost update** comes back as two captures.

Next: [Keyset pagination](keyset-pagination.md)
