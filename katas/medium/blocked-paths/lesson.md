# Lesson: Blocked paths

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Ways to reach an open cell are the ways to reach the open cells directly above and to the left. A blocked cell stores zero and is not a source for its neighbors.

## Why it matters

A wall does not merely lengthen a path. It deletes every sequence that would have stood on that cell. Zero is the count of those sequences.

## How it is used

A warehouse aisle with closed bays, a city grid with blocked intersections, and a game map with walls all count the remaining monotone routes.

## On this kata

On the 3 by 3 sample the center is 0 ways. The top-right corner is reached only along the top row, one way, and the bottom-left only down the left column, one way. The finish adds those two arrivals. `[[1]]` is blocked at the start, so the answer is 0. `[[0]]` is one empty path.

## Check

Why does a blocked finish return 0 even when the rest of the grid is open?

[The drill](../../../lessons/the-drill.md)
