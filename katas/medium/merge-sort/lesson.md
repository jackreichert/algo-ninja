# Lesson: Merge sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Merge sort orders a list by splitting it, sorting the pieces by the same rule, and merging the sorted pieces.

The merge keeps a position in each piece. It copies the smaller value and advances that position. On a tie it copies from the left piece, so equal values keep their original order. One value is already sorted. An empty piece is already sorted.

## Why it matters

Selection sort scans the unsorted tail for the next smallest value. Insertion sort slides a value back through its neighbors. Each value starts one of those scans, so the work grows like n squared. At a hundred thousand values that is too slow.

The contract asks for time proportional to n log n on every input, including a list that is already ordered. One level of merges looks at each value a constant number of times. The pieces halve at every level, so there are about log n levels even in the worst case. A sorted input does not skip a level.

## How it is used

A database sorts a table larger than memory by writing sorted runs and merging them. A join of two tables already ordered on the same key walks those tables the way a merge walks two pieces. The same copy step counts inversions. When a value from the right piece is copied while values remain on the left, each remaining left value is out of order with it.

## On this kata

Leave the caller's list unchanged. Every merge writes a new list. Keep every repeated value. An empty input returns a new empty list. The merge itself has to be written out. A library sort does not implement the algorithm.

Split [5, 1, 4, 2, 3] after the second value, into [5, 1] and [4, 2, 3]. The pieces differ by one because the length is odd. [5] and [1] merge into [1, 5]. [2] and [3] merge into [2, 3], then with [4] into [2, 3, 4]. The final merge sees [1, 5] beside [2, 3, 4]. It copies 1 first, because 1 is smaller than 2. The result is [1, 2, 3, 4, 5].

For [2, 2, 1], the right piece sorts to [1, 2]. The merge copies 1 and then both 2s. The result is [1, 2, 2].

Both pieces are sorted before the merge starts. The copied prefix is sorted, and every waiting value is at least as large as the last value copied. Time stays proportional to n log n. The new lists use memory proportional to n.

## Check

The sorted pieces of [5, 1, 4, 2, 3] are [1, 5] and [2, 3, 4]. Which value does the merge copy first?

[The drill](../../../lessons/the-drill.md)
