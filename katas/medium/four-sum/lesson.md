# Lesson: Four sum

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

After a sort, two fixed indexes choose the first pair and two moving indexes choose the second pair. The sum of the moving pair tells you which end cannot help.

## Why it matters

Four nested scans are cubic in a way that still feels like n to the fourth. The sorted order makes the inner pair linear, so the whole search is one sort plus a cubic scan.

## How it is used

A ledger of four amounts that must hit a budget, a chemistry mix of four doses, and a duplicate-aware combination report all have this shape.

## On this kata

On `[1, 0, -1, 0, -2, 2]` with target 0, the sorted copy is `[-2, -1, 0, 0, 1, 2]`. Fix `-2` and `-1`. The ends `1` and `2` add to 3, which is what remains. That quadruplet is `[-2, -1, 1, 2]`. Later, `-2` with `0` finds `[-2, 0, 0, 2]`, and `-1` with `0` finds `[-1, 0, 0, 1]`.

## Check

Why does `[2, 2, 2, 2, 2]` with target 8 return one quadruplet rather than one row per choice of indexes?

[The drill](../../../lessons/the-drill.md)
