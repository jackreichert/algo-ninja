# Lesson: Recent cache

This lesson explains the idea. It does not show the moves that pass the tests.

## What it is

A recent cache stores key-and-value pairs up to a fixed number of keys, and it forgets the key that has gone unused the longest.

Capacity is that limit on distinct keys. The cache starts empty. A capacity below 1 is rejected at construction. Get returns the stored value and marks the key most recently used. A miss returns nothing and changes nothing. Put stores a value and marks the key most recently used. A put of a key already present replaces the value and evicts nobody. A put of a new key into a full cache first evicts the least recently used key. A use is a successful get or a put of that key.

Get and put both aim at constant average time. One call does not grow more expensive as the capacity grows.

## Why it matters

A plain map remembers every key forever. A cache exists because its memory is bounded. Without eviction the map grows with every new key.

A queue that forgets the oldest insertion uses the bound and the wrong clock. Put "a", put "b", then get "a". Arrival order says "a" is older. Use order says "b" has been idle longer. The next new key evicts "b". A scan of every key to find that oldest use would apply the right rule and miss the time bound.

## How it is used

An operating system keeps recently read disk pages and drops the page unused the longest. A database buffer keeps table pages the same way, because a page touched by the latest query is likely to be touched again. A browser keeps a bounded set of decoded images and drops the one displayed least recently.

The expensive object stays while it keeps being used. Age since last use is the clock. Age since insertion is a different clock.

## On this kata

Build a cache of capacity 2. Put "a" with value 1, then put "b" with value 2. The cache is full, and "b" is more recent.

Get "a" returns 1 and marks "a" most recently used, so "b" is now the least recent. Put "c" with value 3. The key is new and the cache is full, so "b" is evicted first. Get "b" returns nothing, and the miss does not change recency. Get "a" returns 1. Get "c" returns 3.

A later put of "a" with a new value would replace that value and mark "a" most recent. It would not evict "c", because "a" is already present. A get of a present key refreshes that key even when the value stays the same.

## Check

After you put "a", put "b", and get "a" on a cache of capacity 2, you put "c". Which key is evicted?

[The drill](../../../lessons/the-drill.md)
