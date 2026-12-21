# Lesson: Pipe flow

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A pipe carries flow in one direction, from zero up to its capacity. Flow may split and merge. At every town except the source and the sink, inflow equals outflow. The value of a flow is the net amount leaving the source. The pipe flow is the maximum value. Parallel pipes in one direction add their capacities. If the source is the sink, or no path joins them, the value is 0.

An augmenting path runs from source to sink on leftover capacity. Sending f along a pipe lowers the forward leftover by f and raises the reverse leftover by f. The reverse is the option to undo the send. Repeating this on a path with the fewest edges is the Edmonds-Karp algorithm.

## Why it matters

One path carries at most its thinnest pipe. In the sample, 0, 1, 3 carries 4 and 0, 2, 3 carries 2. Either path alone is short of 6.

A search that never undoes a send can stick on a blocking path. The reverse leftover is the undo. Breadth-first search in the leftover graph picks an augmenting path with the fewest edges and keeps the number of rounds bounded.

## How it is used

A water network asks how much can move from a reservoir to a drain. A junction cannot store water, so inflow equals outflow.

A road system asks for the maximum traffic from an entrance to an exit. Parallel lanes add their capacities.

## On this kata

Towns run from 0 through towns - 1. Reject too few towns, a bad id, a pipe that is not three integers, or a negative capacity.

Repeat a breadth-first search from the source through positive leftovers, remembering each town's parent. If the sink is unreachable, stop. The bottleneck is the smallest leftover on the rebuilt path. Add it to the total, subtract it from each forward leftover, and add it to each opposite leftover.

After each round the flow is valid and larger by the bottleneck. When no path remains, the towns reachable from the source form a cut, with the sink on the other side. Its capacity is the sum of the pipes leaving that side. No flow can exceed a cut, and this flow equals it, so the flow is maximum.

On pipes 0 to 1 capacity 5, 0 to 2 capacity 3, 1 to 3 capacity 4, and 2 to 3 capacity 2, the path 0, 1, 3 sends 4 and the path 0, 2, 3 sends 2. The total is 6. The pipe 0 to 1 still has 1 free, and 1 to 3 has none. The pipes into the sink are a cut of 4 + 2, matching the flow. One pipe of capacity 2 carries 2. An empty network whose source equals its sink carries 0.

The time follows the towns times the square of the number of pipes.

## Check

Four units use 0, 1, 3 and two units use 0, 2, 3. The pipe from 0 to 1 still has one unit free. Why does that free unit not raise the total above 6?

[The drill](../../../lessons/the-drill.md)
