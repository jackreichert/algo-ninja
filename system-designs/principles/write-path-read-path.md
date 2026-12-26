# Write path and read path

[All principles](../principles.md)

An append-only log of photo uploads is written in order and almost never updated in place. That store wants a structure that accepts sequential writes and merges them in the background. Interviewers call that an **LSM tree**. An album's photo count and a prefix lookup want a structure that stays sorted, so a range or a point read is cheap. That is a **B-tree**. Putting the upload log in the same B-tree as the album count makes the **write path** do the **read path**'s work.

## Using two paths

The write path can take a high rate of inserts, and the read path can serve a cheap lookup of the folded result. You pay for lag between them and for two stores to operate. A design that writes the upload and updates the album count in one B-tree row will lock that row. A design that only keeps the log will make every read scan it. Write the event to the log. Fold it into the read model. Say how fresh the fold is.

## Tools

### Amazon

DynamoDB and Amazon Keyspaces, which is Cassandra-compatible, take high insert rates and compact in the background. Kinesis or MSK holds the upload log. Aurora and RDS Postgres or MySQL hold the album count in B-trees. OpenSearch serves a search read model built from the log.

A log plus a folded row helps the hot counter. It costs you a reader that sees an old total until the fold runs. Say the delay.

For example, uploads append to Kinesis or MSK. The album count is a row in Aurora. Putting both on one B-tree row locks that row at the upload rate. OpenSearch serves search. The upload log remains the source.

### Google Cloud

Bigtable is the wide, append-friendly store. Pub/Sub or Managed Service for Apache Kafka holds the log. Cloud SQL and AlloyDB hold B-tree rows. Spanner holds a strongly ordered relational row when the read cannot be stale.

Bigtable helps the event write. It costs you a point read of a folded score you should serve from a row you update, or from Memorystore, not from a scan of every event.

For example, Bigtable or the log takes the uploads. Cloud SQL holds the album count. Spanner holds a row that cannot be stale, such as the prints left. The fold can lag, and you say the delay.

### Microsoft Azure

Cosmos DB and Azure Data Explorer take high ingest. Event Hubs holds the log. Azure SQL and Azure Database for PostgreSQL hold the B-tree row.

Event Hubs helps the upload path. It costs you a consumer that must fold into SQL. If that consumer stops, the read path freezes at the last fold. Alarm on that lag.

For example, Cosmos or Event Hubs takes the uploads. Azure SQL holds the album count. If the count stops updating, the fold consumer has stopped. Alarm on that lag.

### Why the upload log and the album count split

A B-tree in Aurora, RDS, Cloud SQL, AlloyDB, Azure SQL, or Postgres wants the album count and the prefix lookup. An LSM-style store, DynamoDB, Keyspaces, Bigtable, or Cosmos at a high insert rate, wants the append-only uploads. Kinesis, MSK, Pub/Sub, Managed Kafka, and Event Hubs hold the log between them. Putting the upload and the album count on one B-tree row locks that row at the upload rate.

You leave the single database when the write path is doing the read path's work and the lock shows up in latency. The fold into the score can lag. Say the delay. You leave a log-only design when every read scans the events. Fold into a row or a cache. OpenSearch, BigQuery, and Azure AI Search are read models, not the source. You move back toward one Postgres or SQL database when the rate fits and the team is operating two stores to avoid a lock they could have scoped to one counter. Two stores are for a rate or a shape that one store bends to hold. They are not a default.

Next: [Replication lag](replication-lag.md)
