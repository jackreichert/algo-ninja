# Lesson: Row bands

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The distance of a node from the root is the number of links on the path that climbs from that node to the root. The root has distance 0. Its children have distance 1. Their children have distance 2. A row band is the list of values at one distance, read from left to right.

Left to right has a precise meaning on a binary tree. Among nodes at the same distance, the children of an earlier parent come before the children of a later parent. Within one parent, the left child comes before the right child. A missing child is omitted. It does not leave a hole in the band.

## Why it matters

A depth-first walk finishes a whole subtree before it touches the other child. In the prompt's tree it would meet 4 and 5 before it meets 3. Those three nodes do not share a distance. 4 and 5 sit one step farther from the root than 3 does. A listing by distance has to hold the nearer unfinished nodes somewhere while it works across a band.

A queue does that. A queue returns nodes in the order they were stored. Store a node only after its parent has been taken from the queue, and store the left child before the right child. The queue then yields an entire band before the next band.

## How it is used

A printer lays out a family tree one generation at a time. A service that fans a job out to both children, and waits until that generation finishes, is processing one band. A breadth-first index of a game map records every tile at step 1, then every tile at step 2, which is the same grouping on a tree of moves.

## On this kata

If the root is missing, return an empty list. Otherwise put the root in a queue. While the queue is not empty, record how many nodes it holds. That count is the width of the current band. Take exactly that many nodes off the queue, append each value to the current band, and put each existing child on the queue, left then right. Children stored during this band belong to the next one. The saved width stops them from joining the band you are writing.

The prompt's tree has root 1, children 2 and 3, and then 4 and 5 under 2. The bands are [[1], [2, 3], [4, 5]]. A tree that is only the node 7 returns [[7]]. The tree is left unchanged.

Each node enters the queue once and leaves it once, so the time is linear in the number of nodes. The extra memory, apart from the result, is the queue. It holds a frontier. A tree shaped like a chain has one node on that frontier. A complete tree of the same size is widest near the leaves, and that frontier can hold about half the nodes.

## Check

In the prompt's tree, why do 4 and 5 share a band with each other and sit apart from 3?

[The drill](../../../lessons/the-drill.md)
