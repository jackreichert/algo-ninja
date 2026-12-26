# Replication lag

[All principles](../principles.md)

A **replica** is behind its **primary**. You pick the consistency a read needs. An album page can be a few seconds old. The count of prints left, which must not go negative, reads and writes the primary.

Read-your-writes means a person sees the thing they just saved. Send that read to the primary, or pass the version they must see.

## Using **replication lag**

Replicas add read capacity and another copy if a machine dies. You pay for a window where a read is old. A count of prints left that reads the replica can oversell. Send that read to the primary. Leave the album page on the replica. Read-your-writes needs a token: the version the write returned, checked on the next read.

## Tools

### Amazon

Aurora, RDS, and DynamoDB global tables replicate. Aurora readers lag. DynamoDB strongly consistent reads hit the writer in the region. S3 read-after-write for a new object is a different promise from a database replica. ElastiCache replicas lag too.

A reader endpoint helps the album page. It costs you the count of prints left, which belongs on the writer endpoint. Name the endpoint in the design.

For example, an album page can read an Aurora replica. The count of prints left reads the writer. A DynamoDB strongly consistent read is that choice on a partitioned store. An ElastiCache replica is still behind.

### Google Cloud

Cloud SQL read replicas, Spanner stale reads, and Firestore replication serve stale or strong reads on purpose. Bigtable replicates and a check-and-mutate still belongs on a consistent path. Cloud Storage object generation is the version token.

A Spanner exact-staleness read helps an album page. It costs you the sale of the last print. Use a strong read, or a read of the version the write returned, for that sale.

For example, an album page can use a Spanner stale read. Selling the last print uses a strong read, or the version the write returned. Cloud SQL replicas serve the album page.

### Microsoft Azure

Azure SQL active geo-replication and read scale-out, Cosmos DB consistency levels from strong to eventual, and PostgreSQL replicas on Azure are the same choice. Cosmos session consistency is the built-in read-your-writes token for one client session.

Session consistency helps a person see their own write. It costs you a different person, or a different region, who will not see it yet. A balance check still wants a stronger read or the primary.

For example, Azure SQL read scale-out serves the album page. Cosmos session consistency lets one client see its own write. The next person, and the count of prints left, use a stronger read.

### Why the read moves back to the primary

Aurora readers, Cloud SQL replicas, Azure SQL read scale-out, and PostgreSQL replicas buy read capacity and a stale page. An album page can use them. The count of prints left cannot. Those reads go to the writer, or they carry the version the write returned. DynamoDB's strongly consistent read and Spanner's strong read are that choice on a partitioned store. Cosmos session consistency is read-your-writes for one client session, and it does not make a second person, or a second region, current.

You leave the replica when the bug is "I bought the last print and the count came back." You leave the primary for everything when the writer is hot and the page did not need to be current. ElastiCache and Memorystore replicas lag too. A cache is not a fix for a read that cannot be old. S3, Cloud Storage, and Blob read-after-write for a new object is a different promise from a database replica. Do not cite it as the reason a balance read can hit a follower.

Global tables and multi-region Cosmos write in more than one place. Lag becomes conflict. That is a bigger move than adding a reader, and it is justified by a region failure, not by read QPS. A replica in the same region is the smaller leave.

Next: [Logical order](logical-order.md)
