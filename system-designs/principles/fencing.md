# Fencing

[All principles](../principles.md)

A lease can expire while a worker is paused. Give each new owner a higher generation and require the destination to reject stale generations. A check made only by the old worker leaves a race. Try [tenant migration](../19-tenant-migration/question.md).

A worker copying the print catalog is paused. Its lease expires. A new worker stores a higher generation. The paused worker wakes and writes. The catalog row rejects that write.

## Using a **fence**

A paused owner cannot write after a new owner has taken the lease, even if the paused owner wakes up and still believes it holds the lock. You pay for a generation on every write, and for a destination that knows the current generation. A lock released only by the worker's own "I am done" is not a fence. The destination, or the row, compares the generation. A generation stored only in the worker's memory dies with the process and does not fence anyone.

## Tools

### Amazon

A DynamoDB lease item stores the generation. A conditional write increments it when a new owner takes over. Every later write to the migrated rows includes that generation and requires it to match. S3 conditional writes can fence an object by etag, which is a generation for that object.

A condition helps because the old worker's write fails in the database. It costs you a worker that catches the failure, refreshes, and writes again with the new generation. That second write is the old worker acting as if it still owns the job. On a fence failure, stop.

For example, a paused worker wakes up and writes a catalog row. The DynamoDB condition requires the generation the new owner stored, so the old write fails. On that failure the old worker stops. An S3 etag fences one object. The catalog row still needs the generation.

### Google Cloud

A Spanner or Firestore generation column, incremented when the lease moves, rides on each mutation. Cloud Storage object generation fences a blob: a writer with a stale generation fails the compose or the overwrite.

An object generation helps a file. It costs you a metadata row the object generation does not cover. Fence the row that says which region owns the tenant. The blobs follow that row.

For example, the generation on the Spanner or Firestore catalog row rides on each mutation. Cloud Storage generation fences a blob. The row that says which region owns the catalog is the one that must reject a stale generation.

### Microsoft Azure

An Azure SQL rowversion or an explicit generation column, and a Blob lease plus an etag, fence the writer. Cosmos DB etags fence one document. A lease that only blocks the Blob and not the catalog row leaves the catalog open to the paused worker.

Fence the catalog. The blob etag then matches the catalog's generation. One number, checked at the destination.

For example, an Azure SQL generation, or a Cosmos etag, fences the catalog. A Blob lease that does not cover the catalog leaves the paused worker a way in. The blob write checks the same generation the catalog stored.

### Why the worker's "I still have the lease" is not a fence

A lease expires while a worker is paused. The new owner increments a generation in DynamoDB, Spanner, Firestore, Azure SQL, or Cosmos. Every later write carries that generation, and the destination rejects a stale one. An S3, Cloud Storage, or Blob etag fences one object. It does not fence the catalog row that says who owns the tenant. Fence the catalog. The blobs follow that number.

You leave a lock that only the old worker checks, because the paused worker will not check it until too late, and by then it writes. On a generation mismatch, stop. A retry that refreshes and writes as the new owner is the old worker taking the job back. People add fencing after a split brain in a migration, which is the tenant-migration case. They remove it to "simplify" and the next pause writes twice. The generation is the whole mechanism. The lease alone is not.

Next: [Recovery objectives](recovery-objectives.md)
