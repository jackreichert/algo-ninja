# Keyset pagination

[All principles](../principles.md)

A page **cursor** is the last item's sort key, and the next query asks for rows after it. An **offset** skips and repeats when the head of the list is moving. **Keyset** beats offset as the query rule. An album asks for the next photos after the last one on the page.

## Using a keyset

The next page is stable when new rows arrive at the head, and the database can seek an index instead of skipping N rows. You pay for a cursor the client must send back, and for a sort that has a total order. A sort key that is not unique skips or repeats rows that share it. Append the id. A keyset cannot jump to page 50. It can go forward and, with a reversed predicate, back. Offset still looks easier for a random page and gets worse as the page number grows.

## Tools

### Amazon

DynamoDB `ExclusiveStartKey` is a keyset the service hands you. Aurora and RDS use `where (created_at, id) < (?, ?) order by created_at desc, id desc limit ?`. OpenSearch `search_after` is the search form. `from` plus `size` is the offset form.

A primary-key cursor helps a partition you already hashed. It costs you a global "newest anywhere" feed. That query wants a different index or a fan-in read model, not a larger offset.

For example, an album asks for photos after the last `(created_at, id)`. DynamoDB hands you `ExclusiveStartKey` for the next page of one partition. `from` plus `size` in OpenSearch skips, and new photos at the head make a later page repeat rows.

### Google Cloud

Bigtable and Firestore start the next page at a key. Cloud SQL uses the same tuple predicate as any Postgres or MySQL. Spanner does too.

A tuple helps the planner use the index. It costs you a client that encodes the cursor badly and skips a row. Opaque-encode the last key. Do not let the client edit the offset back into the API.

For example, Firestore or Bigtable resumes at the last key. Cloud SQL uses the same `(created_at, id)` tuple. Opaque-encode it so the client cannot turn the cursor into a skip count.

### Microsoft Azure

Cosmos DB continuation tokens are a keyset the service owns. Azure SQL and PostgreSQL use the tuple predicate. A continuation token from one query cannot be reused on a different filter.

A token helps because the service made it. It costs you a token stored forever. It can expire or refer to a partition that moved. Be ready to restart the first page.

For example, a Cosmos continuation token is the next page of that query. Reusing it under a new filter is a different page. Azure SQL uses the tuple once the page number grows, because a large skip gets slower as the listing moves.

### Why offset starts failing as the list moves

`OFFSET` on Aurora, Cloud SQL, Azure SQL, or Postgres skips and repeats when the head of an album is moving, and it gets slower as the page number grows. You leave it for a keyset: the last `(created_at, id)`, DynamoDB's `ExclusiveStartKey`, Firestore or Bigtable's resume key, Cosmos's continuation token, OpenSearch `search_after`. The database seeks. New rows at the head do not shift page two.

You cannot jump to page 50 with a keyset. Teams keep offset for a random admin page and then watch it time out. A sort key that is not unique skips or repeats ties. Append the id. A Cosmos token or a DynamoDB key belongs to that query. Reusing it under a new filter is a different page, not the next one. Opaque-encode the cursor so a client cannot edit an offset back into the API.

Next: [Percentiles](percentiles.md)
