# Governor

[All principles](../principles.md)

A rate limit on an operation that gets dangerous when it is fast. One account uploading photos faster than you promised is that limit. It is a product rule with a storage cell, not a second architecture.

## Using a **governor**

One user, one tenant, or one operation cannot outrun the rule you promised. The storage cell makes the rule true across machines. You pay for that cell on the hot path, and for a false limit when the cell is slow. Fail the operation when the cell times out if the danger is real, such as a deploy stampede. Fail open only when the limit is a courtesy, and say which one you chose. A governor is not a capacity plan. The service behind it still has to survive the allowed rate.

## Tools

### Amazon

API Gateway usage plans and WAF rate-based rules limit a caller at the edge. A token bucket in ElastiCache, or a counter conditional write in DynamoDB, limits one account's uploads.

An edge rule helps when the key is an IP or an API key. It costs you the wrong key for "this account uploads too fast," which wants the account id in your store. DynamoDB helps that account cell. It costs you a hot partition if every user shares one counter.

For example, WAF limits an IP that is hammering the door. A DynamoDB or ElastiCache cell limits one account's uploads. The edge cannot see the account.

### Google Cloud

Cloud Armor rate-limits at the edge. Memorystore or Firestore holds the per-account cell. Cloud Tasks dispatch rates govern how fast work leaves a queue.

Armor helps anonymous traffic. It costs you a user limit it cannot see inside the cookie unless you terminate the session first. A Firestore counter helps the account. It costs you a read-modify-write on every upload unless you keep a short bucket in Memorystore and flush it.

For example, Cloud Armor limits anonymous abuse. Firestore or Memorystore holds the rule that one account uploads too fast. A Cloud Tasks dispatch rate governs how fast previews leave the queue. It does not govern how fast people upload.

### Microsoft Azure

API Management and Front Door policies limit a caller. Azure Cache for Redis holds the bucket. Service Bus prefetch and a deploy lock in a single Azure SQL row govern the dangerous operation.

A Redis bucket helps because the check is one round trip. It costs you a Redis failure mode: decide fail open or fail closed before the incident. A single SQL row helps a global deploy lock. It costs you a row every deployer in the world will hammer. One row is the point. Keep the critical section tiny.

For example, Front Door limits an IP. Redis holds the upload bucket. One Azure SQL row can lock a single dangerous operation, and that row is hot on purpose. The critical section stays tiny.

### Why an edge rule and an account cell are different products

API Gateway usage plans, WAF, Cloud Armor, and Front Door see an IP or an API key. They are the right tool for anonymous abuse. You leave them for a cell in ElastiCache, DynamoDB, Memorystore, Firestore, or Azure Cache for Redis when the rule is "this account uploads too fast." The edge cannot see the account until you have already authenticated, and by then the request is inside.

The cell is on the hot path. Fail closed when the danger is real, such as a deploy stampede or a double charge. Fail open only for a courtesy limit, and write that down. A Redis outage that fails open removes the governor at the moment traffic is least normal. A single global counter row is a hot key you built on purpose for a deploy lock. Keep the critical section tiny. Do not use that same row for per-account uploads. Cloud Tasks dispatch rate governs how fast work leaves a queue. It does not govern how fast users arrive. People leave a queue cap in place of an account cap and then wonder why one user can fill the queue.

Next: [Fail fast](fail-fast.md)
