# Lesson: Product run

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The maximum product ending at each index depends on the maximum and the minimum products that ended at the previous index. The minimum matters because a later negative flips it.

## Why it matters

Keeping only the best positive product drops the negative run that would have become the winner. Checking every slice is quadratic.

## How it is used

A stretch of daily multipliers, signed rates, or sensor gains wants the window whose product is largest, zeros included.

## On this kata

On `[2, 3, -2, 4]` the high becomes `6` at `3` and never recovers past it. The later `4` starts a fresh product. On `[-2, 0, -1]` the high reaches `0` and the lone `-1` cannot beat it. On `[-2]` the only product is `-2`.

## Check

On `[-2, 0, -1]`, why is the answer `0` rather than `-1` or `2`?

[The drill](../../../lessons/the-drill.md)
