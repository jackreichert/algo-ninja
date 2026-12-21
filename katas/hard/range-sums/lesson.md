# Lesson: Range sums

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A binary indexed tree answers a prefix sum, and a point change is a delta along the same tree. A range sum is the difference of two prefixes.

## Why it matters

Re-adding the slice after every edit is too slow once both the array and the operation list are long. The tree keeps each edit and each query logarithmic.

## How it is used

A scoreboard that replaces a player's points and then asks for a range total, or a ledger of revisions, has this shape.

## On this kata

On `[1, 3, 5]`, the first sum reads the whole prefix `9`. Setting index `1` from `3` to `2` adds the delta `-1`. The next full sum is `8`.

## Check

Why is the second sum `8` rather than `9` or `10`?

[The drill](../../../lessons/the-drill.md)
