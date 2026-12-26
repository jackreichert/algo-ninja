# Derived data

[All principles](../principles.md)

A value computed from the **source of truth** and stored for reading. An album grid, a count of photos, a list of prints still for sale. **Derived data** is rebuildable. The source wins when they disagree.

A separate read model earns its place when the read shape and the write shape really differ. An album grid earns it. A photo row with a count column does not.

## Using derived data

Reads hit a shape built for the query, and you can rebuild it from the source. You pay for lag and for a second copy that can be wrong. An album grid that is the only copy of a photo cannot be rebuilt. Keep the photo in the source. A list of prints for sale that drifts and cannot be recomputed will sell a print twice. Say which store wins.

## Tools

### Amazon

DynamoDB or Aurora holds the source. DynamoDB Streams, Kinesis, or MSK carries the change. ElastiCache or a second table holds the timeline, the deck, or the score. OpenSearch holds a search shape. Glue or a plain consumer does the fold.

A stream helps the read model stay near the source. It costs you a consumer bug that writes a bad score. Rebuild from the source, or the bad score becomes the product.

For example, the photo row is the source. The album grid, or the count of photos, is a cache or a second table, folded from the stream. OpenSearch holds the search pin. A bad fold is thrown away and rebuilt from the photo.

### Google Cloud

Cloud SQL, Firestore, or Spanner holds the source. Pub/Sub or Datastream carries the change. Bigtable, Memorystore, or BigQuery holds the derived shape. Datastream reads a database log. Pub/Sub carries an event you published.

Datastream helps when you refuse to miss a committed row. It costs you a published event that fired and then rolled back. Prefer the log of commits over an event you emit before the commit, unless the outbox is in the same transaction.

For example, the photo lives in Cloud SQL or Spanner. The album grid lives in Bigtable or BigQuery, fed by Datastream from the commit. A publish that fires before the commit can roll back and leave a photo the album never had.

### Microsoft Azure

Azure SQL or Cosmos DB holds the source. Cosmos change feed or Event Hubs carries it. Azure Cache for Redis or a second container holds the read model. Azure AI Search holds a search shape.

A change feed helps because it is the commit, not a side publish. It costs you a processor that is behind. The source still answers a read that cannot be stale. The cache answers the rest.

For example, the account lives in Azure SQL or Cosmos. The read model lives in Redis or Azure AI Search, fed by the change feed. If you cannot rebuild that model, a flush loses the account.

### Why the read model is allowed to be thrown away

The photo and the print's row live in Aurora, Cloud SQL, Spanner, Firestore, Azure SQL, or Cosmos. The album grid and the search pin live in ElastiCache, a second table, OpenSearch, Memorystore, Bigtable, BigQuery, Redis, or Azure AI Search. You build the second store when the read shape and the write shape really differ. An album grid earns it. A photo row with a count column does not.

DynamoDB Streams, Kinesis, Datastream, Pub/Sub, and the Cosmos change feed should follow the commit, not a publish you fired before the transaction rolled back. An outbox is the publish that is allowed, because it committed with the row. You throw the read model away and rebuild when a consumer bug writes a bad score. If you cannot rebuild, the derived store has become the source, and a cache flush is data loss. Teams leave a cache-as-source after the first flush. They leave a single table for an album grid when the read of every photo in the album no longer fits the write path of one photo insert.

Next: [Saga](saga.md)
