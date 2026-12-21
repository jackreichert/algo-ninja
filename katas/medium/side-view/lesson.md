# Lesson: Side view

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A side view is the last value on each breadth-first row. The row is the same row row bands would list, trimmed to its final node.

## Why it matters

The right spine of the root misses nodes that stick out farther on the left at a deeper row. The last node is a property of the row, not of the right pointer.

## How it is used

A skyline of a file tree from the right, the last visible window in each floor of a building, and the last log in each generation of a process tree all keep one node per depth.

## On this kata

On the first sample the rows are `[1]`, `[2, 3]`, and `[5, 4]`. The last values are 1, 3, and 4. On the left-leaning sample the rows are `[1]`, `[2]`, and `[4]`, so the view is `[1, 2, 4]` even though 4 is a left child.

## Check

On the first sample, why is 2 absent from `[1, 3, 4]` even though 2 is a child of the root?

[The drill](../../../lessons/the-drill.md)
