# Lesson: Order pick

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Partition around a pivot. The pivot's final span tells you whether the rank is there, to the left, or to the right. Only one side continues.

## Why it matters

A full sort orders values the caller never asked about. One partition throws away a fraction of them, and the average cost stays linear.

## How it is used

Finding a percentile, the kth score, and an order statistic without presenting a sorted report all stop once the rank is known.

## On this kata

Sorted, `[3, 2, 1, 5, 6, 4]` is `1, 2, 3, 4, 5, 6`. Rank 2 is 2. The partition does not need to finish ordering 3, 4, 5, and 6.

## Check

Why is the fourth value of `[3, 2, 3, 1, 2, 4, 5, 5, 6]` equal to 3 rather than 2?

[The drill](../../../lessons/the-drill.md)
