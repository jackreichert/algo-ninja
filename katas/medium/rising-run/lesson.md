# Lesson: Rising run

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The rising run of a list is the length of its longest strictly increasing subsequence. A subsequence keeps input order and may skip values. Each chosen value is greater than the one before it. An equal value does not extend a run. The empty list has length 0. One value has length 1. The kata returns that length.

## Why it matters

The longest contiguous climb misses runs that skip. In 3, 1, 2, 1, 8 the contiguous climbs have length 2, while 1, 2, 8 has length 3. Comparing every pair fills a quadratic table. The list may hold 100,000 values, and the aim is O(n log n).

The longest length so far is not enough. After a 3, a later 1 must be allowed to begin a new run, or the following 2 has nothing to extend.

## How it is used

A price series asks for the longest chain of strictly higher prices, skipping days that fell or tied. The answer is a length.

Patience sorting lays a deck into piles whose tops are the smallest tails of increasing subsequences. The number of piles is the rising-run length.

A chain of software versions asks how long a strict improvement can run when intermediate builds may be skipped. Equal numbers do not count as progress.

## On this kata

Keep a list tails. The entry tails[j] is the smallest ending value of any strictly increasing subsequence of length j + 1 in the prefix so far. The list itself stays strictly increasing.

For each new value x, binary-search the leftmost tail that is greater than or equal to x. If none exists, append x: a longer run ends at x. If one exists, replace it with x. Any run that ended with the old tail can end with x, and a smaller end is easier to extend. Replacing an equal tail in place stops an equal value from growing the run.

After each value, the length of tails is the rising run of the prefix. Replacing a tail can mix values from different subsequences. The length stays correct, which is all this kata asks.

On 3, 1, 2, 1, 8 the list starts as 3. The 1 replaces 3. The 2 appends, leaving 1, 2. The next 1 replaces the first tail that is at least 1. The 8 appends, leaving 1, 2, 8. The length is 3. On 1, 2, 2, 3 the second 2 replaces the tail 2, so both 2s are not used. The 3 appends and the length is 3. On 5, 4, 3 each value replaces the only tail, and the length is 1.

Each of the n values does one binary search. The time is O(n log n). The tails list holds at most n integers.

## Check

In 3, 1, 2, 1, 8 the tails list holds 3 when the first 1 arrives. What does tails become, and why can the later 2 still grow a run of length 2?

[The drill](../../../lessons/the-drill.md)
