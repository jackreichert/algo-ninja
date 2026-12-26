# Pessimistic offline lock

[All principles](../principles.md)

Reserve the row before the slow step, and release it if the person walks away. Conflicts are common and a merge would hurt. The last copy of a print is that case. The person reserves it before the payment call. A deadline can release the reservation if they walk away. For an external charge it triggers reconciliation. The expiry sweeper is housekeeping. The **conditional update** is what makes the hold true.

## Using a **pessimistic lock**

The second person learns the seat, the cash, or the driver is taken before they do the slow work. You pay for abandoned holds. A person who walks away leaves the row locked until a deadline. Sweep the deadline. Make the original write conditional so two sweeper races cannot both believe they hold it. A lock without a deadline is an outage the next time a worker dies.

## Tools

### Amazon

A DynamoDB item with a holder id and an expiry, written with a condition that the item is free or expired, is the hold. Aurora `select for update` holds a database row for a short transaction, not for a human thinking for ten minutes. Step Functions can wait, but the row is still the lock.

A conditional item helps a hold that outlives one process. It costs you a sweeper. SQS delay on the expiry check helps the sweeper. The queue message is not the lock.

For example, the last copy of a print is reserved with a holder and an expiry in DynamoDB before the payment call. The condition requires the item to be free or expired. Aurora `select for update` fits a short transaction. It does not fit a person who might think for ten minutes.

### Google Cloud

A Firestore transaction that sets the holder, a Spanner row lock inside a short transaction, and a Cloud Storage generation as a fence are the tools. Spanner's lock is the wrong tool for a ten-minute human pause. Write an expiry column instead.

A transaction helps the reserve be atomic. It costs you a transaction you hold open while calling a payment provider. Commit the hold, call the provider, then commit the result.

For example, a Firestore transaction sets the holder and the expiry, then commits, and then you call the payment provider. A Spanner lock held open across that call fills the pool with people who are still paying.

### Microsoft Azure

A Cosmos document with a holder and an expiry, an Azure SQL row lock for a short transaction, and a Blob lease for a single writer on a blob are the tools. A Blob lease expires. Renew it if the worker is still the owner.

A lease helps one compiler or one migrator. It costs you a lease on a hot row that every buyer would have to take. Use a row in the database for the print. Use the blob lease for a blob.

For example, a Cosmos document with a holder and an expiry reserves the last print. A Blob lease fits one migrator writing one blob. Every buyer taking that same lease would serialize the sale on one blob.

### Why the lock has to outlive the process

`select for update` and a Spanner read-write transaction end when the transaction ends. A payment call or a person who might walk away does not fit inside it. You write a holder and an expiry with a condition that the row is free, in DynamoDB, Firestore, or Cosmos, then you call the slow system, then you commit the result. The sweeper releases expired holds. The condition is what makes the hold true. The queue message that says "expire this" is housekeeping, and two sweepers can race if the release is not conditional.

A Blob lease fits one writer on one blob, such as a migrator. It is a bad lock for the last print, because every buyer would take the same lease. Use the row for the print. You leave a lock with no deadline when the first dead worker holds the last unit until someone notices. You leave a long-held database transaction for the expiry row when the connection pool fills with people who are still thinking.

Next: [Lost update](lost-update.md)
