# Lesson: Path count

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The number of ways to reach a cell is the ways to reach the cell above, plus the ways to reach the cell to the left. The edges have only one incoming direction.

## Why it matters

Listing sequences repeats the same prefixes. The cell total already combines every way to arrive there, so the next step is an addition.

## How it is used

A courier that only moves east or south, a lattice path, and a tournament bracket that must take a fixed number of wins and losses all count the same sequences.

## On this kata

On a 3 by 2 grid the right move has three positions among the three steps, so the count is 3. On 1 by 1 you are already at the end, so the count is 1. On 3 by 7 you need two downs among eight steps, and the addition table produces 28.

## Check

Why does `path_count(3, 2)` equal 3 rather than 2?

[The drill](../../../lessons/the-drill.md)
