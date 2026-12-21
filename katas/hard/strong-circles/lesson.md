# Lesson: Strong circles

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A road is one-way. Town A reaches town B when a sequence of roads leads from A to B. A circle is a largest set of towns in which every town can reach every other town. Adding any further town would destroy that mutual reach. A town with no roads forms a circle by itself.

The circles partition the towns. Every town sits in exactly one. If A and B reach each other, and B and C reach each other, then A and C do too.

## Why it matters

Treating each road as two-way merges towns that cannot travel back. In the prompt's roads, town 1 reaches town 3. A two-way reading would place 3 with 0, 1, and 2. Town 3 has no road out, so 3 cannot reach 0.

Searching forward and backward from every town also finds the circles, and it repeats each road once per town. Two depth-first passes examine each road a constant number of times. The first pass records finish order. A town finishes when every road that leaves it has been followed and those neighbors have finished. The second pass walks the roads backward, from the last town to finish toward the first. Each reversed walk that starts at an unassigned town collects one circle.

## How it is used

A compiler groups functions that can call their way back to each other. A web crawl groups pages that reach each other by links. A street map groups intersections that stay mutually reachable on one-way streets.

## On this kata

Towns are numbered from 0 through towns - 1. Reject a count below 1, and reject a road that is not two integer ids in range. Leave the road list unchanged.

For each town, list the roads that leave it and the roads that enter it. A road `[a, b]` leaves a and enters b. The entering lists are the reversed network.

Walk the leaving roads depth first. Start from each unvisited town, in increasing id. Append a town to a finish list when its walk is done. Then walk the entering roads from the last finished town back to the first. Skip a town already placed. Otherwise start a circle and collect every unplaced town that the reversed walk reaches.

Sort the ids inside each circle. Sort the circles by their smallest id. On four towns and roads `[0, 1]`, `[1, 2]`, `[2, 0]`, and `[1, 3]`, towns 0, 1, and 2 reach one another. Town 3 does not reach them. The result is `[[0, 1, 2], [3]]`. One town and no roads returns `[[0]]`.

Each road is followed a constant number of times. Time is linear in towns plus roads. Extra memory holds both road lists, the finish list, and a stack of one frame per town.

A new one-way road can pull in a third circle that already lies on a route from the road's destination back to its source. That road closes one loop through every circle on the route.

## Check

In the four-town example, why is town 3 outside the circle that holds 0, 1, and 2?

[The drill](../../../lessons/the-drill.md)
