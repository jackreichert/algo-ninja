# Partitioning and hot keys

[All principles](../principles.md)

Split rows by a key so one machine does not hold the table. **Hash** the key when you want even spread and point lookups. **Range** the key when you want a sorted scan.

A hot key defeats both. One huge album, or one photo that everyone captions at once. The fix is to isolate that key: a cache, a queue of deltas, a waiting room, or extra stripes whose counts you add at read time. Name the hot key out loud. It is the part of the design that breaks first.

## Using partitioning

Reads and writes of different keys run on different machines, and a sorted key keeps a range scan local. You pay for a key you chose too early. A hash destroys range order. A range creates a hot edge, such as "today" all landing on the last shard. A hot key ignores both schemes. Isolate that key on purpose. Do not expect a bigger cluster to fix one row everyone writes.

## Tools

### Amazon DynamoDB, Kinesis, and Aurora

DynamoDB hashes a partition key and can keep a sort key inside it. A hot item throttles that partition. Kinesis shards are key-hashed the same way. Aurora and RDS Postgres or MySQL split by a key you choose, often with a range or a hash index, and a single hot row is still one row in one buffer pool.

DynamoDB helps point lookups at high write rates when the key spreads. It costs you one huge album. Stripe that album or queue its deltas. A relational primary helps transactions on one row. It costs you a table that does not split until you shard it yourself.

For example, a user id spreads point reads of albums. One photo that everyone captions is a hot item. Adding capacity does not split that row. Stripe it, or put a queue of deltas in front of it.

### Google Cloud Bigtable, Spanner, and Firestore

Bigtable rows are ordered by key. A key that starts with a timestamp piles new writes on one tablet. A hashed prefix spreads them and costs you ordered scans. Spanner and Firestore split by key ranges as the data grows. A hot document is still one document.

Bigtable helps a wide append-friendly key. It costs you a key that looks sequential. Spanner helps when you need transactions across a spread of keys. It costs you a hot row the splitter cannot cut smaller than that row.

For example, a key that starts with a timestamp piles today's uploads on one Bigtable tablet. A hashed prefix spreads them and costs the ordered scan. A hot Firestore document is still one document.

### Microsoft Azure Cosmos DB and Azure SQL

Cosmos DB hashes or ranges a partition key you declare. A logical partition has a size ceiling and a throughput ceiling. Azure SQL and PostgreSQL on Azure stay one primary until you shard or use a hyperscale tier. A hot row is still one row.

Cosmos helps when the partition key matches the query. It costs you a fan-out query when you did not include the key, and a tenant id that puts one large tenant alone on a hot partition. Put a second component in the key, or isolate that tenant.

For example, a partition key of tenant id puts one giant tenant on one logical partition, and that partition has a size ceiling and a throughput ceiling. A hot row in Azure SQL is still one row.

### Why you change the key, not the cluster size

DynamoDB, Kinesis, Cosmos, Bigtable, Spanner, and Firestore will split a spread-out key. They will not split one hot item into two items. Adding capacity beside one huge album, or one photo everyone captions, does not move that row. You change the key, stripe the hot item and add the stripes at read time, or you put a cache and a queue of deltas in front of it.

You leave a hash for a range when the product is a sorted scan and point lookups are rare. You leave a range, especially a timestamp prefix on Bigtable, when the latest tablet is the only one taking writes. A hashed prefix spreads them and costs you the ordered scan. You leave Cosmos or DynamoDB for Aurora, Cloud SQL, or Azure SQL when the queries are not the partition key and every read fans out. You leave the relational primary for a partitioned store when one machine's disk and write rate are the ceiling and the access really is by key. A hot row is still one row after that move. Name it before you pick the product.

Next: [Write path and read path](write-path-read-path.md)
