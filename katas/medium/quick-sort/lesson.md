# Lesson: Quick sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Quick sort orders a range by partitioning it around a pivot. After the partition, every value strictly left of the pivot is smaller than the pivot, and every value on the other side is greater than or equal to the pivot. The pivot sits in its final place. The same rule then sorts each side.

Here the pivot is the last value of the range. Values equal to the pivot stay on the greater-or-equal side.

## Why it matters

Merge sort guarantees about n log n comparisons and spends a second array of length n. Insertion sort becomes quadratic on a long list. Quick sort rearranges one working copy. When each pivot splits its range into two substantial sides, the depth is about log n and the time is O(n log n).

A pivot that is the extreme value leaves one side empty and the other of length n - 1. The recursion becomes a chain and the time becomes quadratic. The contract fixes the pivot, so that chain is part of the algorithm.

## How it is used

Language runtimes sort arrays of comparable keys with quick sort, or with a hybrid that uses the same partition. The two sides occupy neighboring slices, which keeps the work in cache.

The same partition finds an order statistic. Once the pivot sits at its final index, a search for one rank continues into only one side. This kata asks for the full order, so both sides are sorted.

## On this kata

Copy the input first. The caller's list stays unchanged. Every occurrence remains. The list 5, 1, 4, 2, 3 becomes 1, 2, 3, 4, 5. The list 3, 3, 1 becomes 1, 3, 3.

On a range from lo through hi, stop when it holds fewer than two values. The pivot is the value at hi. Scan i from lo through hi - 1, and keep a boundary p that starts at lo. When the value at i is strictly less than the pivot, swap it with the value at p and advance p. After the scan, swap the pivot into index p.

Every index below p then holds a smaller value. Index p holds the pivot. Every index above p holds a greater or equal value. Recurse on lo through p - 1 and on p + 1 through hi.

On n identical values, nothing is strictly smaller than the pivot, so the left side is empty and the right side has length n - 1. On a sorted list whose last value is the maximum, the right side is empty and the left side has length n - 1. In both cases the active length drops by one per call. The maximum call-stack depth is n, and the time is quadratic. When pivots land near the middle, the depth is about log n and the time is O(n log n). The bound of 100,000 values is for typical inputs, where the split is balanced.

## Check

On n identical values, how long is the side sorted next, and what is the maximum call-stack depth?

[The drill](../../../lessons/the-drill.md)
