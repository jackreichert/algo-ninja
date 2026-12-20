# Lesson: Selection sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Selection sort orders a list by repeatedly selecting a smallest remaining value and placing it next. The result is nondecreasing. Equal values are kept. The input list is left unchanged. The work happens on a copy. An empty input returns a new empty list.

The sorted region is a prefix. It starts empty. At each step the algorithm scans the unsorted suffix, selects a smallest value in that suffix, and swaps it with the first position of the suffix. That position joins the prefix. Every value in the prefix is then less than or equal to every value still in the suffix, and the prefix itself is nondecreasing.

## Why it matters

Bubble sort can stop when a pass swaps nothing, because that pass is a witness that the neighbors are ordered. Selection sort does not look for that witness. It scans the whole suffix to be sure which value is a minimum. On a list that is already sorted, the scan still happens once for each prefix length. The number of comparisons grows with the square of the length even then. The length bound here is one thousand.

The exchange count is the other fact. Each step swaps at most once, putting the selected value at the boundary. A boundary that already holds a minimum changes nothing. The writes stay few next to the comparisons.

A scan that only looked at neighbors could miss a smaller value later in the suffix. The full scan of the suffix is what makes the selected value a true minimum.

## How it is used

A memory where writing is expensive and comparing is cheap fits this sort. Each position is written a small number of times. The comparisons are allowed to be many.

A tournament that fills places from first to last, by picking a best remaining player, is the same selection. The prefix is the ranking so far.

A person who repeatedly pulls a lowest remaining card into the next slot is running this algorithm by hand. The look across the remaining cards is the inner scan.

## On this kata

The invariant is the prefix. It holds the smallest values of the copy, in nondecreasing order. The step sets a boundary at the first unsorted index. It scans from that boundary through the end and remembers where a smallest value sits. It swaps that value with the boundary. The boundary then advances by one.

On `[5, 1, 4, 2]` the first selection finds 1 and swaps it with 5, leaving `[1, 5, 4, 2]`. The next finds 2 and swaps it with 5, leaving `[1, 2, 4, 5]`. The next finds 4 already at the boundary. The last position is the only value left. On `[3, 3, 1]` the first selection swaps 1 with the first 3, leaving `[1, 3, 3]`. Both 3s remain. The original list stays unchanged.

The comparisons are quadratic even when the input is already sorted.

## Check

On `[3, 3, 1]`, which value moves into the first position, and how many 3s remain afterward?

[The drill](../../../lessons/the-drill.md)
