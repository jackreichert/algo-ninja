# Lesson: Spiral read

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Four bounds frame the unread ring. Each pass reads one side and pulls that bound inward until the frame collapses.

## Why it matters

A visited set also works. The bounds know the next cell without storing every visit, and they stop a single row from being read twice.

## How it is used

Printing a matrix as a spiral, peeling layers from a sensor grid, and reading a clockwise camera sweep all follow the same edges.

## On this kata

On the 3 by 3, the top reads `1, 2, 3`, the right reads `6, 9`, the bottom reads `8, 7`, and the left reads `4`. The frame then holds only `5`.

## Check

Why is `4` read after `7` rather than immediately after `3`?

[The drill](../../../lessons/the-drill.md)
