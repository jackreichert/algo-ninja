# Claim check

[All principles](../principles.md)

The message carries a **token**. The heavy bytes live somewhere else. A photo is too big for the queue body. The message holds the key. A worker reads the bytes from storage. The queue stays small, and many messages can name one photo.

## Using a **claim check**

The queue and the log stay small, and many messages can name one blob. You pay for a second read and for a lifetime rule. The consumer can arrive after the blob was deleted, or before the blob is visible. Write the blob first, then the message. Delete the blob only after every consumer that needed it has finished, or keep it by the same retention as the message.

## Tools

### Amazon S3

The message holds a bucket and a key, or a version id. SQS, SNS, and Kinesis carry the pointer. S3 event notifications can also be the signal that the blob exists.

A version id helps when a later overwrite must not change the bytes this message named. It costs you a bucket policy: a world-readable object is a second product you did not mean to launch.

For example, a photo is too big for the queue body. The message holds the bucket, the key, and the version id. The worker reads the bytes from S3.

### Google Cloud Storage

The pointer is a bucket and an object name, plus a generation when the exact bytes matter. Pub/Sub carries the pointer. Object finalize notifications are the signal.

A generation helps the consumer detect a replace. It costs you a life cycle rule that deletes the object while a slow subscription still holds the name.

For example, a chunk list names the object and the generation. Pub/Sub carries that pointer. The worker reads the bytes after the object is visible.

### Azure Blob Storage

The pointer is a container and a blob name, plus a version or an etag. Service Bus or Event Grid carries it. Blob created events are the signal.

A version helps the claim stay stable. It costs you a shared access signature you must scope to that blob and that lifetime. A long-lived account key in the message is a leaked credential, not a claim check.

For example, a deploy message holds the artifact id. The zip sits in Blob storage, and the worker fetches it. The message does not carry an account key.

### Why the bytes leave the message

You move the body to S3, Cloud Storage, or Blob when the message hits the queue cap, or when two consumers need the same bytes and should not each hold a copy in a log. The message keeps a bucket, a key, and a version or generation. Write the object first, then publish. A consumer that arrives before the object is visible, or after a lifecycle rule deleted it, is the new failure mode the queue did not have.

You move back to an inline body when the payload is small and the extra read dominates. A claim check for a 200-byte caption adds a storage outage to a path that was one queue receive. S3 version id, a Cloud Storage generation, and a Blob version or etag are how the name stays stable after an overwrite. A shared access signature or a public object is a second product. Scope it to that object and a short life, or the claim check is a leaked credential that happens to point at bytes.

Teams leave one cloud's object store for another rarely for this pattern. They leave an in-queue body for the object store because retention, size, and fan-out stopped fitting the message. The queue product can stay. SQS, Pub/Sub, and Service Bus all carry a pointer equally well.

Next: [Correlation identifier](correlation-id.md)
