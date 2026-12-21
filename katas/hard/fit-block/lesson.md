# Lesson: Fit block

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Sort so that any later envelope is the only one that might fit outside an earlier one. The longest nest is the longest strictly increasing subsequence of the heights in that order.

## Why it matters

Comparing every pair is a square search. Once width order is fixed, the second dimension is the same rising-run problem, and the reversed ties stop equal widths from looking like a rise.

## How it is used

Nested boxes in a warehouse, Russian-doll packing, and a chain of windows that must be strictly smaller in both axes all want this length.

## On this kata

`[2, 3], [5, 4], [6, 7]` is a chain of 3. `[6, 4]` cannot follow `[5, 4]` because the heights are equal. Two copies of `[1, 1]` have the same width, so the reversed height order keeps the second height from extending the first, and the length is 1. `[4, 5]` and `[4, 6]` share a width, so only one of them nests into `[6, 7]`.

## Check

Why does `[6, 4]` fail to extend `[5, 4]` even though 6 is wider than 5?

[The drill](../../../lessons/the-drill.md)
