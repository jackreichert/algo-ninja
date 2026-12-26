# Shared authorization across products

## Clarifying answers

Forty services make 50,000 checks/s. Private reads must honor revocation within five seconds of commit. Public content can use a separate path. Nested groups are allowed. Previously downloaded bytes cannot be recalled. Login is a separate system. It answers who the caller is, including a company-wide single sign-on. This service answers whether that caller may take this action on this resource. A valid login is not an allow.

## Basic answer

Store versioned subject, relation and resource edges. A check takes tenant, actor, action and resource. Traverse only within the tenant, detect cycles and bound work. Return a decision and policy version. Batch search checks and filter before exposing snippets or counts.

## Advanced answer

At 50,000 checks/s, a 90% cache hit rate leaves 5,000 origin checks/s. A cold cache multiplies that load tenfold. Cache allow decisions only within the freshness budget. One second of replica lag plus three seconds of cache lifetime leaves one second for clock and delivery uncertainty. Require proof of freshness or deny.

## Decision review

**A team proposes hour-long signed URLs to avoid permission checks on downloads. Can the five-second target survive?**

A bearer URL valid for an hour bypasses later revocation. Put private downloads behind an enforcing gateway or issue capabilities bounded by the remaining freshness budget. Define checks for new requests and ongoing streams separately. Recheck long exports at delivery. An invalidation event alone can be lost.

### Prove it and own the outcome

Shadow current decisions and investigate every new allow. Revoke a nested group while a cache is isolated, then test search, downloads and exports. Roll out by tenant. The identity team owns policy semantics. Product teams own enforcement at each entry point. Stop expansion on unauthorized access and retain the stricter path.

### Who pays for the latency of checks across product boundaries?

Measure the end-to-end budget at the calling product. The identity team owns decision latency and freshness. Product teams own batching and the number of checks per request. Fund shared caching only after measuring repeated work and proving the revocation bound.

## Principles

Explain where **replication lag** affects this decision using the [replication lag lesson](../principles/replication-lag.md). Which guarantee fails first if you remove that mechanism?
