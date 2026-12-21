# Lesson: Lightest span

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A span is a set of undirected roads that connects every town and contains no cycle. That set is a tree. On n towns, every tree has n - 1 roads. Its weight is the sum of those road weights. The lightest span has a sum as small as any other span. Several spans can share that sum. The kata returns the sum.

Weights may be negative. A more negative weight is lighter, because the sum we want is the smallest one. The span is still a tree. An extra negative road would close a cycle, so it stays out.

## Why it matters

Taking the n - 1 lightest roads with no further test can close a cycle among the cheap roads and leave a far town out. A road inside an existing group does not help the span. A lightest road that leaves a connected group for a town still outside does. Some lightest span includes that crossing. Replacing it with a heavier road across the same split would raise the sum.

Sort the roads from lightest to heaviest, and accept a road only when its ends lie in different groups. Each accepted road is a lightest crossing at the moment it is considered. A road whose ends already share a group is skipped. That is one pass after the sort.

## How it is used

A utility chooses cable routes so every town is joined at minimum total cost. A network designer picks backup links the same way, because a loop wastes a link. Clustering merges the closest groups until one group remains, and the total it adds is this weight.

## On this kata

Reject a town count below 1, a road that is not three integers, or an endpoint outside `0` through `towns - 1`. Leave the road list unchanged. One town costs 0. If the towns cannot all be connected, return nothing.

Sort so smaller weights come first. Start each town in its own group. Walk the sorted roads once. Different representatives mean add the weight and union. A shared representative means skip the road. Stop after `towns - 1` accepted roads. If one group never forms, return nothing.

On three towns and roads `[0, 1, 1]`, `[1, 2, 2]`, and `[0, 2, 9]`, the roads are already lightest first. Weight 1 joins 0 and 1. Weight 2 joins town 2. Weight 9 would close a cycle. The sum is 3. Two towns and no roads return nothing. One town returns 0.

The sort dominates the time. The pass is nearly linear in the number of roads when union uses rank and path compression. Equal weights may be taken in either order. The roads may differ, and the minimum sum stays the same.

## Check

In the three-town example, why is the span's weight 3 rather than a sum that includes the road of weight 9?

[The drill](../../../lessons/the-drill.md)
