# Lesson: Extra road

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

An undirected road joins two towns in both directions. A cycle is a walk that leaves a town and returns to it without repeating a road. The extra road is the first road, in opening order, that closes a cycle. Later roads may still open. The answer keeps the two town ids in the order the input listed them.

Towns start separate. A road closes a cycle when its ends already lie in the same group. A repeated road does that. A road from a town to itself does that, because both ends are the same town. A road between different groups merges them instead.

## Why it matters

A scan for a repeated pair misses the cycle that towns 0, 1, and 2 form with three distinct roads. Looking only at the last road fails too. The extra road can sit in the middle, and a later road can still bring in a new town.

A disjoint set tracks the groups as the roads open. Each town stores a parent. Find returns the group's representative, and union merges two groups. The ends close a cycle when they already share a representative. That test does not rebuild the reachable set after every road.

## How it is used

A paving crew wants the first link that creates a loop, while later links still join new towns. A network asks which backup cable first made a redundant path. A friend graph asks which introduction first placed someone in a group they had already joined.

## On this kata

There are `towns` towns, numbered from 0 through `towns - 1`, and the road count must equal `towns`. Reject a town count below 1, and reject a road that is not two integer ids in range. Also reject more than one cycle-closing road, or a town still disconnected at the end. Leave the road list unchanged. Return a new two-id list in the original order.

Start each town alone. For each road, find both ends. Matching representatives mean this road is extra. Remember it, and do not merge. Different representatives mean union. Exactly one road must match, and the final group count must be 1.

On four towns and roads `[0, 1]`, `[1, 2]`, `[2, 0]`, `[2, 3]`, the third road finds 0 and 2 already joined through 1. The extra road is `[2, 0]`. The later road `[2, 3]` only brings in town 3. On `[0, 1]`, `[1, 2]`, `[0, 2]`, `[2, 3]` the extra road is `[0, 2]`, not the last road. On two towns, `[0, 1]` followed by `[0, 1]` returns `[0, 1]`.

Each road does a constant number of finds and at most one union. With path compression and union by rank, that work is nearly constant per road.

## Check

In `[[0, 1], [1, 2], [2, 0], [2, 3]]`, why is the extra road `[2, 0]` rather than `[2, 3]`?

[The drill](../../../lessons/the-drill.md)
