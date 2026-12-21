# Lesson: Ring stretch

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Kadane keeps the best sum that ends at the current index, and the same idea keeps the worst sum. The ring answer is the better of the plain best and the total minus the worst middle.

## Why it matters

A line answer misses the slice that crosses the ends. Total minus the smallest single value is also wrong when the weak middle is longer than one cell, or when every value is positive.

## How it is used

A circular highway of tolls, a ring buffer of daily profits, and a necklace of scores that may cross the clasp all ask for a slice that is allowed to wrap once.

## On this kata

On `[5, -3, 5]` the plain best is `5 + -3 + 5`, which is 7, or a lone 5. The weakest middle is `-3`. The total is 7, so 7 minus `-3` is 10, and that wrap is better. On `[-2, -3, -1]` the weakest slice is the whole list, so the wrap is thrown out and the answer is `-1`.

## Check

Why is the answer for `[1, 2, 3]` the whole list, 6, and not 5 from dropping the smallest value?

[The drill](../../../lessons/the-drill.md)
