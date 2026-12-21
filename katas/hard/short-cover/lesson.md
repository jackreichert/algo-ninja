# Lesson: Short cover

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Two ends bound a contiguous slice. The right end grows until the sum is large enough. The left end then shrinks while the sum still qualifies.

## Why it matters

Every slice can be checked in quadratic time. Positive values make a discarded left end stay discarded, so each index enters and leaves once.

## How it is used

The shortest stretch of positive readings that covers a quota, the fewest consecutive days that meet a sales target, and a bandwidth window with a byte floor all have this shape.

## On this kata

On `[2, 3, 1, 2, 4, 3]` with target 7, the window first qualifies at `2+3+1+2`, length 4. Shrinking drops the first 2. Adding 4 qualifies again, and shrinking reaches `2+4` and then `4`. Adding 3 makes `4+3`, length 2. No shorter cover appears.

## Check

Why is the answer for `[1, 1, 1]` and target 4 equal to 0 rather than 3?

[The drill](../../../lessons/the-drill.md)
