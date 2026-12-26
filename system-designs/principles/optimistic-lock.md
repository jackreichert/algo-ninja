# Optimistic offline lock

[All principles](../principles.md)

A person reads a version, edits, and saves. The save wins only if the version is still current. This is the default when two edits are rare and a conflict can be shown. Two phones edit the same photo caption. Both save the version they read. One save wins. The other gets the current caption back, and you can show both.

## Using an **optimistic lock**

Writers do not hold a lock while a person thinks. Conflicts surface at save time, when you can show both copies. You pay for a conflict path. A silent last-write-wins throws away one edit. A conflict on a hot row fails most saves and tells you this row wanted a pessimistic lock or a narrower scope. Return the current version on conflict so the client can merge or reload.

## Tools

### Amazon

DynamoDB conditional writes compare a version attribute. S3 conditional writes compare an etag. Aurora and RDS use a `where version = ?` update and a row count of one.

A condition helps because the database decides the race. It costs you a client that retries the write without rereading. That retry will fail again, or worse, overwrite if you drop the condition on the retry.

For example, two phones read the same caption version and both save. The DynamoDB condition, or the S3 etag, lets one win. The other gets the current version back and can show both copies.

### Google Cloud

Firestore preconditions, Spanner mutations that check a column, and Cloud Storage object generations do the compare.

A generation helps a file upload. It costs you a client that uploads to a new name and then forgets to compare when it updates the pointer. Compare on the pointer row too.

For example, a Cloud Storage generation, or a Firestore precondition, guards the file pointer. Compare the pointer row too. Otherwise the upload lands and the pointer still names the old generation.

### Microsoft Azure

Cosmos DB etag access conditions, Azure SQL rowversion, and Blob etag conditions are the same compare.

An etag helps one document. It costs you a business action that spans two documents. Then one etag is not the lock. Use a transaction, or accept two steps and a repair.

For example, a Cosmos etag guards the one document two devices share. A business action that spans two documents needs a transaction, or two steps and a repair. Azure SQL rowversion is the same compare on one row.

### Why you stop holding a lock while a person thinks

A database row lock in Aurora, Spanner, or Azure SQL is for a short transaction. A person editing a document for ten minutes wants a version compare: DynamoDB condition, S3 etag, Firestore precondition, Cloud Storage generation, Cosmos etag, Azure SQL rowversion, Blob etag. The save wins only if the version is still current. Two phones that save the same caption version become two copies you can show. Last-write-wins throws one away.

You leave the optimistic compare for a pessimistic hold when conflicts are common and a merge would hurt: the last seat, the same cash, the same driver. The symptom is that most saves fail the condition and the client reloads forever. You leave the pessimistic hold and come back when conflicts were rare and the abandoned locks were the outage. A retry that drops the condition and writes anyway is how the bug returns. On conflict, reread and return the current version.

Next: [Pessimistic offline lock](pessimistic-lock.md)
