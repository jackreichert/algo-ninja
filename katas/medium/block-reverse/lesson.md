# Lesson: Block reverse

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Cut the list into contiguous blocks of length `k`. Reverse a block only when it is full. Copy a short tail as it stands.

## Why it matters

Reversing the whole list is one walk. Stopping every `k` values is the same walk with a boundary, which is how a list is reversed in groups without building a node type first.

## How it is used

Paging a log in groups, reversing `k` tasks at a time, and the list version of a group reverse all stop at the same boundary.

## On this kata

On `[1, 2, 3, 4, 5]` with `k` 2, the blocks are `1, 2`, then `3, 4`, then `5`. The full blocks flip to `2, 1` and `4, 3`. The last value stays. The result is `[2, 1, 4, 3, 5]`.

## Check

Why does `[1, 2, 3]` with `k` 5 stay `[1, 2, 3]`?

[The drill](../../../lessons/the-drill.md)
