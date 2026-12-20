# Lesson: Cheapest route

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A one-way road carries a toll that is zero or positive. A route costs the sum of its tolls. The cheapest route has the smallest sum. The same town as start and end costs 0, by the empty route. If no route exists, there is no cheapest cost.

The search is Dijkstra's algorithm. It depends on every toll being nonnegative.

## Why it matters

Breadth-first search counts roads. On the sample, 0, 1, 3 uses two roads and costs 7, while 0, 1, 2, 3 uses three roads and costs 4. Fewer roads can cost more.

Listing every simple path is exponential in the towns. Nonnegative tolls give a shortcut: once a town is reached by a cheapest route, a later route cannot improve it, because every extra road adds zero or more. A negative toll would break that shortcut, so the contract rejects it. A zero toll is legal, and it must not send the search around a zero cycle forever.

## How it is used

A navigator prices a trip on one-way toll roads. The driver wants the smallest sum.

A network routes packets over links with nonnegative delay. The first time a node is settled, its delay from the source is final.

A courier crosses one-way streets. A street with toll 0 is free and still has a direction. The same settlement prices the trip.

## On this kata

Towns are numbered from 0 through towns - 1. Reject too few towns, an out-of-range id, a road that is not three integers, or a negative toll. Leave the road list unchanged. If the start equals the end, return 0.

The start costs 0. Every other town starts unreachable. A min-heap holds towns by tentative cost. Settle a town the first time you remove it. That cost is final. Skip a later entry for a settled town.

From a settled town u, each outgoing road offers the destination the cost of u plus the toll. If that offer is strictly smaller, write it and push the destination. The strict test keeps a zero toll from requeuing a town that did not improve.

Every settled town holds its cheapest cost from the start. The first time the end is settled, that cost is the answer. If the end is never settled, there is no route.

On the roads 0 to 1 toll 1, 0 to 2 toll 4, 1 to 2 toll 1, 1 to 3 toll 6, and 2 to 3 toll 2, settling 0 offers 1 a cost of 1 and 2 a cost of 4. Settling 1 lowers 2 to 2 and offers 3 a cost of 7. Settling 2 lowers 3 to 4. The cheapest toll from 0 to 3 is 4, along 0, 1, 2, 3. The route 0, 1, 3 costs 7. The route 0, 2, 3 costs 6.

A binary heap makes the time O((towns + roads) log towns).

## Check

Settling town 1 offers town 3 a cost of 7. Why may that cost still fall to 4?

[The drill](../../../lessons/the-drill.md)
