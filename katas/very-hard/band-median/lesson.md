# Lesson: Band median

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Two heaps split the window at the middle. The low heap's top is the median. A delayed-delete map forgets a value that has left the window but is not yet on top.

## Why it matters

Sorting every window is correct and repeats work. The heaps keep the middle available, and lazy deletion avoids searching inside a heap.

## How it is used

A streaming median over the last `k` readings, a sliding grade report, and a fixed-width robust summary all need this middle value.

## On this kata

Window `1, 3, -1` has middle 1. Slide to `3, -1, -3`: middle `-1`. Slide to `-1, -3, 5`: middle `-1`. Then `3`, `5`, and `6` follow as the window moves.

## Check

Why is the first median 1 when the window ends on `-1`?

[The drill](../../../lessons/the-drill.md)
