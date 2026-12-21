# Lesson: Common thread

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A common thread is a sequence of code points that appears in both labels in the same order. Characters between the chosen ones may be skipped, and each position is used at most once. Comparison is case-sensitive. The result is the length of a longest thread. An empty label, or a pair of labels with no shared code point, has length 0.

This length is the longest common subsequence of the two labels.

## Why it matters

A common substring has to be contiguous. The labels axb and ayb share only single-letter blocks, while the thread ab has length 2 once x and y are skipped. Listing every subsequence of the shorter label is exponential. The labels are a few hundred characters, and the contract asks for time proportional to the product of the lengths.

The longest thread of two prefixes depends only on shorter prefixes, so a cell per pair of prefixes replaces the listing.

## How it is used

A diff aligns two versions of a line by the longest order they still share. Skipped characters are the insertions and deletions. The length says how much survived.

Two short DNA strands are compared with gaps allowed. The longest common subsequence is the conserved order.

A spelling aid counts how many characters of a typed word appear, in order, inside a dictionary word. The code points A and a share nothing.

## On this kata

Let L(i, j) be the longest thread of the first i code points of the left label and the first j of the right. An empty prefix forces L(0, j) and L(i, 0) to 0.

When the last code points of the two prefixes are equal, they can end a thread, and L(i, j) is L(i - 1, j - 1) + 1. When they differ, L(i, j) is the larger of L(i - 1, j) and L(i, j - 1).

Fill increasing i and, for each i, increasing j. The answer is the cell at the two full lengths. After those prefixes are filled, L(i, j) is their longest thread.

On axb and ayb the leading a starts a thread of length 1, x and y leave it at 1, and the final b extends it to 2. On ace and abcde the thread a, c, e has length 3. On axbycz and abc the thread a, b, c has length 3. On abc and def the length is 0. On abc and abc it is 3. On an empty label and abc it is 0. On A and a it is 0.

A full table is O(m n) time and memory. The length alone needs only the previous row, so memory can fall to O(min(m, n)). The characters themselves, which this kata does not return, need the decisions saved.

## Check

In axb and ayb, the final characters match. Which earlier length does that match extend, and what is the result?

[The drill](../../../lessons/the-drill.md)
