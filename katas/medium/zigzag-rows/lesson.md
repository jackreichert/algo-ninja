# Lesson: Zigzag rows

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A queue holds one row. You record that row left to right, then reverse the record when the row index is odd. Children are always queued left child first.

## Why it matters

Reversing the child queue would scramble the next row. The direction belongs to the output row, not to the walk.

## How it is used

A display that snakes across a hierarchy, a printer that alternates direction each line, and a level listing with a zigzag all share this rule.

## On this kata

The sample root row is `[3]`. Its children, left then right, are `9` and `20`. That row is reversed to `[20, 9]`. Their children, still gathered left to right, are `15` and `7`, and that row is not reversed.

## Check

Why is the third sample row `[15, 7]` and not `[7, 15]`?

[The drill](../../../lessons/the-drill.md)
