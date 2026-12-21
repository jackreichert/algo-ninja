# Lesson: Bit counts

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each integer reuses the bit count of its right shift. The dropped last bit adds one only when it was a `1`.

## Why it matters

Counting bits from scratch for every `i` repeats work already done for `i >> 1`. The table makes each new count a single add.

## How it is used

A table of population counts for ids `0` through `n`, or a histogram of how many flags are set in each small integer, is this list.

## On this kata

`bit_counts(5)` starts `[0]`. `1` adds a bit to `0`. `2` shifts to `1` and is even, so it stays `1`. `3` shifts to `1` and is odd, so it is `2`. `4` shifts to `2` and stays `1`. `5` shifts to `2` and adds one, so it is `2`.

## Check

Why is `ans[4]` equal to `1` when `ans[5]` is `2`?

[The drill](../../../lessons/the-drill.md)
