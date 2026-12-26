# Ad click aggregation

## Clarifying answers

Peak 200,000 events/s at 250 bytes each. Show provisional totals within one minute. Close the UTC day after a 24-hour lateness window. Producers retain stable event ids on retry.

## Basic answer

Acknowledge only durable appends. Partition the event log by click id, deduplicate by that id and emit minute totals by campaign and shard. Store absolute, versioned shard totals so a retry replaces the same result. Query by summing the latest versions. Preserve immutable input for independent replay.

## Advanced answer

Peak input is 50 MB/s or 4.32 TB/day if sustained, before replication. A hot campaign spreads across shards. A two-day retry horizon could require 34.56 billion ids at sustained peak. Budget for that state or separate approximate live reporting from exact batch close. Live unique viewers can be a HyperLogLog on the campaign. That sketch is for the dashboard. The daily close sums the versioned shard totals and does not read the sketch.

## Decision review

**A replay raises yesterday's total by 2% after invoices went out. Which number should customers see?**

Recompute from the same immutable input boundary and rules version. Separate duplicates from late arrivals and rule changes. Publish a versioned correction linked to the original invoice after review. Never replace an issued bill silently. Exclude events outside the live dedupe horizon from direct increments and reconcile them in batch.

### Prove it and own the outcome

Run both pipelines through two closes. Diff event ids for every billed mismatch. Stop invoice publication on unexplained differences while dashboards remain marked provisional. Data engineering owns replay. Billing approves corrections and the ongoing retention cost.

### What happens when the same event id carries two payloads?

Treat a repeated id with a different payload as a conflict. Preserve both versions for inspection, quarantine the disputed charge and ask the producer to identify the authoritative event. A last-write-wins rule would let replay order change the bill.

## Principles

Explain where **derived data** affects this decision using the [derived data lesson](../principles/derived-data.md). Which guarantee fails first if you remove that mechanism?
