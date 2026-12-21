# Lesson: Balloon burst

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A span table stores the best total for bursting every balloon strictly between two fixed balloons. Those two stay up until the open span is finished, so they are the neighbors of the last burst.

## Why it matters

The first burst changes every later neighbor, so the subproblems overlap in a messy way. The last burst has known neighbors, and the two sides become independent spans.

## How it is used

A demolition order where the payout depends on the buildings still standing, and a matrix-chain style split where the last cut is the one you choose, have this shape.

## On this kata

On `[1, 5]` the walls are 1 and 1. Bursting 1 last scores `1 * 1 * 1` after the right span has already scored `1 * 5 * 1`, for 6. Bursting 5 last scores `1 * 5 * 1` after the left span has scored `1 * 1 * 5`, for 10. On `[3, 1, 5, 8]` the same last-burst table reaches 167. An empty row has no open balloon and scores 0.

## Check

On `[1, 5]`, why is 6 a legal total and still not the answer?

[The drill](../../../lessons/the-drill.md)
