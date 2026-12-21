# Lesson: Kth largest

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The kth largest value is the entry in position k when every occurrence is ranked from largest to smallest. Rank 1 is the maximum. Each copy takes a rank of its own, so two equal values fill two consecutive ranks. The kth largest is an order statistic: a value defined by its place in that order.

## Why it matters

Sorting the whole list reveals every rank. That costs O(n log n) time and disturbs the caller's list unless you copy it. The contract asks for one rank, in O(n log k) time and O(k) extra memory. A single scan can remember the maximum. It cannot remember rank k, because a new value can push an old candidate out of the top k.

A sorted array of every value seen so far can name the rank, and each insertion may shift O(n) entries. Across the list that work is quadratic.

## How it is used

A monitoring desk keeps the k slowest requests of the day without storing a sorted history of every request.

A teacher reports the kth highest score. Tied scores each take a place, so two equal scores can fill two ranks.

A stream that may store only k candidates uses the same bound while the input runs on past any single disk.

## On this kata

Keep a min-heap of the k largest values read so far. The root of a min-heap is its smallest value. While the heap holds fewer than k values, push the new one. Once it holds k, the root is the kth largest of the prefix. If the next value is smaller than or equal to that root, skip it. If it is larger, remove the root and push the new value. The size stays k.

The invariant is that the heap holds the k largest values of the prefix, duplicates included, and that the root is the least of them. At the end, the root is the answer. Leave the caller's list unchanged. Raise an error unless k is between 1 and the length inclusive. An empty list has no valid rank.

On 3, 2, 1, 5, 6, 4 with k equal to 2, the heap takes 3 and 2, ignores 1, replaces 2 with 5, replaces 3 with 6, and ignores 4. The root is 5. Only 6 ranks ahead of 5. Rank 1 on the same list is 6. Rank 6 is 1, because the heap holds every value and the root falls to the minimum. On 3, 3 with k equal to 2, both copies stay and the root is 3.

Each of the n values does at most one heap operation on k entries, which is O(log k). Extra memory is O(k).

## Check

After reading 3, 2, 1, 5, and 6 while seeking rank 2, which two values are in the heap, and which one is the root?

[The drill](../../../lessons/the-drill.md)
