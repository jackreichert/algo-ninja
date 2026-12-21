# Lesson: Union find

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A disjoint set is a partition of items into groups. Every item belongs to exactly one group. One item in the group is the representative. Two items share a group exactly when they have the same representative. Find returns that representative. Union merges the two groups that contain its arguments. Connected asks whether two items already share a group. Count is the number of groups.

The groups are stored as parent links. Each item stores the id of an item in its own group. An item that stores its own id is a representative, and it is the root of its group. The other items form trees that point toward that root. Find follows parent links until it reaches a root.

## Why it matters

A list of group labels answers find in one read. Union then repaints every member of one group. One merge can touch every item, and a long series of merges becomes quadratic.

The parent forest changes one link per merge. One root becomes a child of the other root. Members are not repainted. Path compression shortens later finds. After find walks from an item to its root, it points every item on that path at the root.

Union by rank keeps those trees short. Rank is an upper bound on a root's height. A new item has rank 0. The root of smaller rank becomes a child of the root of larger rank, and the larger rank stays put. Equal ranks let either root be the parent, and that parent's rank grows by one. Compression does not change ranks, because a shortcut never lengthens a path.

## How it is used

A road network merges two towns when a road opens, then asks whether two towns are already connected. A minimum spanning tree uses the same test to skip a road that would close a cycle. Image tools merge adjacent pixels of one color and count the regions that remain.

## On this kata

A size of zero is a valid empty collection, with count 0. A negative size is an error. Items are numbered from 0 through size - 1. An item outside that range, passed to find, union, or connected, is an error.

Find follows parents to the root and compresses that path. Union finds both roots. Equal roots mean the items already share a group, so the count stays. Otherwise the roots link by rank and the count drops by one. Connected compares the two roots.

Five items start at count 5, and 0 is not connected to 1. Union 0 with 1, then 1 with 2. Now 0 and 2 share a representative, and the count is 3. Union 3 with 4. The count is 2.

A sequence of finds and unions takes nearly constant amortized time per call. The slow function behind that bound stays at or below 4 for any collection you will store. Each item keeps a parent link.

## Check

After union of 0 with 1 and union of 1 with 2 on five items, why is 0 connected to 2?

[The drill](../../../lessons/the-drill.md)
