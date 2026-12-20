# Lesson: Refund route

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A refund is a negative toll. The cost of a route is still the sum of its tolls, and a route may revisit towns. A negative cycle is a loop whose tolls sum to less than zero. Repeating it drives the sum as low as you like. If the start can reach such a cycle and the end is still reachable from it, there is no lowest toll. No route at all is the same kind of absence. If the start equals the end, the empty route costs 0 unless a negative cycle can leave the start and return to it.

The search is the Bellman-Ford algorithm.

## Why it matters

Dijkstra settles a town once. A later refund can make that settled cost too high. On a loop that refunds more than it charges, there is no final cost. Listing only simple routes misses the damaging ones, which wind around the cycle. The algorithm must notice that one more lap is always cheaper, and only when that lap lies on the way from start to end.

## How it is used

A ticket graph gives some legs a rebate. A rebate loop a traveler can ride forever means no lowest fare exists.

An arbitrage detector looks for a cycle of exchanges that pays a profit. Written as tolls, that cycle is negative.

## On this kata

Towns run from 0 through towns - 1. Reject too few towns, a bad id, or a road that is not three integers. A toll may be negative. Leave the road list unchanged.

Set the start's distance to 0 and every other town unreachable. One pass relaxes every road: if the source distance is finite and the source plus the toll is strictly smaller, write that smaller distance. Repeat the pass towns - 1 times. A simple cheapest route has at most that many roads, so a town with a finite minimum now holds it.

One more pass detects a negative cycle reachable from the start. Mark every destination that can still be relaxed, then spread the mark along outgoing roads. If the end is marked, the total has no floor. If the end is unreachable, there is no route. Otherwise return its distance.

On 0 to 1 toll 4 and 0 to 2 toll -2, the distance to 2 is -2, and there is no cycle. On 0 to 1 toll 1, 1 to 2 toll -1, and 2 to 1 toll -1, the loop between 1 and 2 sums to -2. The start reaches it and town 2 lies on it, so the answer is absent. One town, no roads, start and end both 0, returns 0.

Each pass scans every road, and the passes are proportional to the towns. The time is O(towns times the number of roads).

## Check

On the roads 0 to 1 toll 1, 1 to 2 toll -1, and 2 to 1 toll -1, why is there no lowest toll from 0 to 2?

[The drill](../../../lessons/the-drill.md)
