# Load spreading

[All principles](../principles.md)

A **load balancer** is part of the path a request walks. **Round robin** is the interview name for "the next request goes to the next healthy machine." It is safe when the process is stateless. No session stuck to one machine, state in a database or a cache. The upload API stores nothing on the machine, so it can sit behind round robin.

Hashing is the other spread. Every request for one key goes to the owner of that key. One shipment's scans, and one album's caption, are hashed. Round robin on those would split one lock across machines.

Hash partitioning, hot keys, and a rebalance that moves only the keys that have to move are the data words. Interviewers call the even version of that **consistent hashing**.

## Using load spreading

Round robin uses the whole fleet for stateless work and drops a dead machine out of rotation. Hashing keeps one key's lock and cache on one owner. Round robin costs you nothing on a stateless handler and costs you correctness on a key that needs an owner. Hashing costs you a **hot key**: one huge album lands on one machine. Name the hot key. Rebalance should move only the keys whose owner changed.

## Tools

### Amazon

Application Load Balancer and Network Load Balancer spread stateless HTTP and TCP. ALB can do least-outstanding-requests, which is kinder than pure round robin when requests vary in cost. Stickiness exists and fights the stateless rule. DynamoDB, ElastiCache cluster mode, and Kinesis shards hash a key to a partition.

ALB helps the stateless API. Sticky sessions cost you a machine that holds a user's memory and then dies. DynamoDB hashing helps point reads. It costs you a hot partition you fix by a different key, not by adding a load balancer.

For example, the upload API sits behind an application load balancer with no stickiness, because any machine can serve the read. One shipment's scans are hashed so one key has one owner. A huge album is still one partition.

### Google Cloud

Application Load Balancer and Network Load Balancer spread stateless traffic. Cloud Run and GKE services sit behind them. Bigtable, Spanner, and Memorystore cluster hashing put a key on an owner.

A global load balancer helps a stateless edge. It costs you a design that stores the session in the instance. Put the session in Memorystore or a database. Bigtable helps a wide key space. A single hot row still needs a different design.

For example, Cloud Run spreads stateless reads of the catalog. The session lives in Memorystore. Bigtable hashes a wide key for point reads. A single hot row still needs another design.

### Microsoft Azure

Azure Load Balancer spreads TCP. Application Gateway and Front Door spread HTTP. Cosmos DB hashes a partition key. Azure Cache for Redis cluster hashes a slot.

Load Balancer helps a stateless pool and does almost no HTTP-aware choice. Application Gateway helps when you need a path rule. It costs you another hop. Cosmos helps when the partition key spreads. A partition key of the tenant id puts one huge tenant on one partition. Choose the key the hot row will actually have.

For example, a load balancer spreads a stateless pool. Cosmos hashes a partition key for shipment scans. One huge album as the only key puts that album on one partition.

### Why round robin and a hash are not interchangeable

ALB, NLB, Google Cloud load balancers, Azure Load Balancer, Application Gateway, and Front Door spread stateless work. Least-outstanding-requests on an HTTP balancer is kinder than pure round robin when some requests are slow. Stickiness is the feature teams turn on to hide a session in memory, and it is why that machine's death logs the user out. Move the session to ElastiCache, Memorystore, or a database, and turn stickiness off.

You leave the balancer's spread for a hash when one key must have one owner: one shipment's scans, or one album's caption. DynamoDB, Bigtable, Spanner, Cosmos, and a Redis cluster already hash. Round robin across those owners splits one lock. A hash does not fix a hot key. The huge album is still one partition. Consistent hashing, or Dynamo-style partitioning, only saves you on rebalance: a dead owner moves the keys that must move, not the whole table. People migrate from a sticky load balancer to a hash when the bug is correctness. They migrate from a hash to a stateless pool when the bug is that one key's machine is hot and the work never needed an owner.

Next: [Partitioning and hot keys](partitioning.md)
