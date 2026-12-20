# Lesson: Best stretch

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A stretch is a nonempty run of consecutive values. Values inside the run stay in their places. None of them may be skipped. The sum of a stretch is the sum of its values. The best stretch is any stretch whose sum is at least as large as every other stretch's sum. The function returns that sum.

In `[1, -2, 3, 4, -1]` the stretch `[3, 4]` sums to 7, which beats the whole list and beats `[3, 4, -1]`. In `[5, -1, 2]` the whole list sums to 6. Dropping the `-1` would leave values that are not consecutive. In `[-2, -1, -3]` the best sum is `-1`, the single largest element. A one-element list is its own best stretch. An empty list has no stretch, so the function raises.

## Why it matters

Every pair of endpoints is a stretch, so trying them all is quadratic. The length may be a hundred thousand. The assignment asks for one pass and a fixed amount of extra memory.

The best stretch ending at an index is the element alone, or that element added to the best stretch ending just before it. Call that previous best the open sum. The new open sum is the larger of the element and the element plus the open sum. Adding a negative open sum only lowers the element, so the larger choice starts fresh. The best sum of a prefix is its largest open sum.

The next step needs the previous open sum and the best sum so far. A table of every open sum would spend memory that grows with the list. Two integers are enough.

## How it is used

A series of daily profits asks for the most profitable consecutive run of days. A loss is a negative entry. The run cannot skip a day in the middle.

A signal trace asks for the contiguous window with the greatest energy. When every sample is negative, the window is the single least-bad sample.

## On this kata

The invariant is the open sum and the best sum. The open sum is the best stretch that ends at the element just read. The best sum is the greatest open sum in the prefix. The step reads the next value and replaces the open sum with the larger of that value and that value plus the old open sum. The best sum updates when the new open sum is greater. At the first element the open sum is the element itself.

On `[1, -2, 3, 4, -1]` the open sums are 1, then -1, then 3, then 7, then 6. The best is 7. On `[-2, -1, -3]` the open sums are -2, then -1, then -3. The best is -1. On `[4]` the result is 4. On `[5, -1, 2]` the open sums are 5, then 4, then 6. The best is 6.

The pass is linear. The extra memory is the open sum and the best sum.

## Check

On `[-2, -1, -3]`, why is the best sum `-1` rather than the sum of `-2` and `-1`?

[The drill](../../../lessons/the-drill.md)
