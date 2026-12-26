# Dogpile

[All principles](../principles.md)

Many clients retry at the same moment, or many requests miss a cache at the same moment, and the **stampede** is worse than the original fault. **Jitter** on retries. One worker rebuilds a hot cache key. An origin shield in front of the stored photos is the same idea: collapse a herd into one fetch.

A popular preview expires. Every phone misses at once. One worker rebuilds it. The others take the previous preview, or wait briefly. Retries wait a random extra moment, so the recovery is not a second outage.

## Using a stampede control

One fetch serves the herd, and retries spread out so a recovery is not a second outage. You pay for a lock around the rebuild and for slightly staler data if you serve the old value while one worker refreshes it. A lock that every request waits on is the stampede moved into the lock. Only one request rebuilds. The others wait briefly or take the previous value.

## Tools

### Amazon

ElastiCache holds the hot value. A conditional write in DynamoDB, or a short lock key, elects one rebuilder. CloudFront's origin shield collapses many edge misses into one origin fetch. SDK retry modes add jitter. SQS delay and FIFO groups do not replace jitter on a client retry.

A shield helps video and other cacheable bytes. It costs you a dynamic API that should not sit behind a long cache. Jitter helps every client. It costs you nothing you would want to skip. Turn it on in the SDK instead of writing a private sleep.

For example, a hot cache key for a photo preview expires, and every edge misses together. One worker rebuilds. CloudFront origin shield collapses the rest into one origin fetch. SDK retries use jitter, so the recovery is not a second outage.

### Google Cloud

Memorystore holds the value. A Firestore transaction elects one rebuilder. Cloud CDN collapses cacheable misses. Client libraries retry with jitter. Pub/Sub does not debounce your user's refresh button.

A single-flight lock helps a hot key. It costs you a lock row that is now the hot key. Keep the lock short and serve a stale value to everyone else.

For example, a hot preview misses in Memorystore. One Firestore transaction elects the rebuilder. Everyone else takes the previous value. Cloud CDN collapses cacheable misses. A payment does not sit behind that cache.

### Microsoft Azure

Azure Cache for Redis holds the value. A Cosmos conditional create elects the rebuilder. Azure Front Door and CDN collapse cacheable misses. SDK retries should use jitter.

Redis helps the fast path. It costs you a rebuild that itself calls a database with one connection per waiting request if you did not single-flight. One rebuild, many waiters.

For example, Redis holds the hot preview. One Cosmos conditional create elects the rebuilder. The waiters do not each call the database. SDK retries use jitter.

### Why one cache miss becomes the outage

ElastiCache, Memorystore, and Azure Cache for Redis make the hot read cheap and the miss expensive. When the key expires, every waiter misses together. You elect one rebuilder with a conditional write in DynamoDB, Firestore, or Cosmos, and everyone else takes the previous value or waits briefly. A lock that every request blocks on is the stampede moved into the lock row. Keep it short.

CloudFront origin shield, Cloud CDN, and Azure Front Door or CDN collapse cacheable misses for bytes that are safe to share. You leave the shield off a payment. The API is not a photo preview. SDK retry jitter is the other half, on AWS, Google, and Azure clients. Turn it on before you write a private sleep. People move from "retry immediately on 500" to jitter after the recovery is worse than the fault. Pub/Sub, SQS, and Service Bus do not debounce a user's refresh button. That herd is in the client.

Next: [Load spreading](load-spreading.md)
