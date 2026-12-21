# Lesson: Reverse pairs

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Merge sort splits the list, counts reverse pairs inside each half, then counts pairs that cross the middle while both halves are sorted. The merge joins the halves afterward.

## Why it matters

Checking every pair is quadratic. The sorted halves turn the cross pairs into a forward pointer, so each split does linear extra work.

## How it is used

A ranking where an earlier score more than doubles a later one, counted across a whole list, has this shape.

## On this kata

On `[1, 3, 2, 3, 1]` the two counted pairs are both a `3` with the last `1`. `2` against that `1` fails because `2 > 2` is false. The empty list never splits into a pair.

## Check

Why does index pair `(2, 4)` in `[1, 3, 2, 3, 1]` not count, even though `2` sits before the final `1`?

[The drill](../../../lessons/the-drill.md)
