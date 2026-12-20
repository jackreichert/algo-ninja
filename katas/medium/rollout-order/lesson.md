# Lesson: Rollout order

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A dependency is an ordered pair. The pair `(before, after)` says that `before` appears earlier than `after`. A feature with no pair is still in the release. A legal order lists each feature once and respects every pair.

Several legal orders can exist. At the first position where two orders differ, the smaller name wins. Names compare case-sensitively by Unicode code point. A shorter name comes first when it is a prefix of a longer one. The lexicographically smallest legal order beats every other legal order under that rule.

A cycle is a chain of dependencies that returns to its start. A feature that depends on itself is a cycle of length one. No legal order exists then.

## Why it matters

Sorting the names ignores the pairs. The alphabetically first name may still have a predecessor. Sorting by the count of incoming pairs fails too. One incoming pair can hide a long chain.

Build the order from the features that are free. A feature is free when every predecessor has already been placed. Among the free features, place the smallest name. At the first position where two legal orders differ, both names were free, because their predecessors sit in the shared prefix. The smaller name beats every order that picks the larger one there. Repeating that choice yields the lexicographically smallest order.

## How it is used

A build system compiles a library before the program that links it, and breaks ties by job name. A course list puts each prerequisite first and lets the earlier title win a tie. A package installer downloads dependencies first, in a stable name order when several packages are ready.

## On this kata

Reject a duplicate feature name, a pair that names something outside the list, and a pair of two equal names. Count a repeated pair once.

Give each feature the number of distinct predecessors it still needs, and record which features follow it. Put every feature with count zero into a priority queue that yields the smallest name. Append that name to the order, and decrease the count of each follower. A follower whose count hits zero joins the queue.

If the order contains every feature, return it. If some feature never becomes free, a cycle remains and the result is nothing. Two empty inputs return an empty list.

On `web`, `api`, and `db`, with pairs `(db, api)` and `(db, web)`, only `db` starts free. After `db`, both `api` and `web` are free, and `api` is smaller. The order is `[db, api, web]`, which beats `[db, web, api]`. Features `b` and `a` with no pairs give `[a, b]`. A cycle between `a` and `b`, or the pair `(a, a)`, returns nothing.

Each feature enters the queue once, and each pair is inspected a constant number of times. With up to 10,000 features and 50,000 pairs, the time is proportional to (n + e) log n.

## Check

Why does `[db, api, web]` beat `[db, web, api]` in the first example?

[The drill](../../../lessons/the-drill.md)
