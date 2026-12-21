# Lesson: Pair sum

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A pair sum is a choice of two different positions whose values add to a target.

Return those indexes, smaller index first. Among all adding pairs, choose the smallest right index. If several pairs share it, choose the smallest left index. If no pair adds to the target, return nothing. Values may be negative or zero.

## Why it matters

A double loop can apply that tie-break, and a hundred thousand values make it too slow. The contract asks for one pass and extra memory proportional to n.

Sorting and walking inward from both ends finds two values, then loses the original indexes unless you carry them along. The smallest right index is a fact about positions, so the pass has to see the list in index order.

At a right index j, the partner must hold the complement, the target minus the value at j. A table from value to earliest index answers that lookup.

## How it is used

A ledger looks for two postings that settle a known difference. A packing list looks for two crates whose weights add to a limit and prefers the pair that finishes earlier. A compiler looks for two relocations that sum to a target address.

## On this kata

Scan from left to right. The table maps each value to the earliest index where it has been seen. At index j, look up the complement before you store the value at j, so a value is not paired with itself. If the complement is present, return the stored index together with j and stop. This j is the smallest possible right index, because every earlier one missed. The stored index is the smallest left index for that complement. If the complement is absent, store j only when the value is not already in the table.

Walk [3, 2, 4] with target 6. Index 0 stores 3. Index 1 stores 2. Index 2 holds 4, whose complement 2 sits at 1. Return [1, 2].

[2, 7, 11, 15] with target 9 returns [0, 1], because 7 finds 2 at index 0. [3, 3] with target 6 returns [0, 1]. The lookup happens before the second 3 is stored.

For [2, 2, 5] and target 7, the second 2 does not replace index 0. At index 2 the complement 2 is found at 0, so the pair is [0, 2].

For [1, 3, 7, 0, 9] and target 10, index 2 holds 7 and finds 3 at index 1. Return [1, 2]. The pair of 1 and 9 ends at index 4, a larger right index. [1, 2, 3] with target 7 finishes with no hit.

Each index does a constant amount of table work. Extra memory is proportional to n.

## Check

The target is 6, the table holds 3 at index 0 and 2 at index 1, and the next value is 4. Which index pair is returned?

[The drill](../../../lessons/the-drill.md)
