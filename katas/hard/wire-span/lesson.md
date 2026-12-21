# Lesson: Wire span

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Build every pairwise Manhattan edge, then keep the cheapest edges that join different components until one component remains.

## Why it matters

Trying every tree is exponential. Sorting the possible wires and skipping the ones that close a cycle builds the cheapest connection.

## How it is used

Wiring warehouses on a city grid, connecting sensors by street distance, and any complete graph with Manhattan weights use this span.

## On this kata

The cheapest wires are length 3 between `[2, 2]` and `[5, 2]`, length 4 between `[0, 0]` and `[2, 2]`, and length 4 between `[5, 2]` and `[7, 0]`. The far point `[3, 10]` joins for 9. The total is 20.

## Check

Why is the wire from `[0, 0]` to `[7, 0]`, length 7, not part of the cheapest span?

[The drill](../../../lessons/the-drill.md)
