# Lesson: Rotated search

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A rotated list is an increasing list of distinct values whose tail has been moved, as one block, to the front.

Both blocks keep their original order, so there is at most one break, where a larger value is followed by a smaller one. [4, 5, 6, 7, 0, 1, 2] is 0, 1, 2, 4, 5, 6, 7 with 4, 5, 6, 7 moved forward. [1, 2, 3, 4] has no break. The search returns the target's index in the list as given, or -1 if it is absent.

## Why it matters

A linear scan is too slow for the contract, which asks for time proportional to log n and constant extra memory. Ordinary binary search is the right speed on a fully increasing list and the wrong test here. In [4, 5, 6, 7, 0, 1, 2] the middle value is 7. The target 0 is smaller, so an ordinary search looks left into 4, 5, 6. The target sits on the right, at index 4.

One portion beside the middle is still fully increasing. The search names that portion, then asks whether the target lives inside it.

## How it is used

A circular log buffer is ordered inside each wrap and broken where the buffer restarted. A table of version numbers that rolled past a maximum has this assignment's shape. A dictionary rotated as a block, without shuffling inside the block, uses the same halving rule.

## On this kata

Keep a closed index range that might still hold the target. An empty range returns -1. The middle index is the low index plus half the width. If the middle value is the target, return it.

If the value at the low index is at most the middle value, the left portion is increasing. If the target is at least that low value and below the middle value, keep the left portion. Otherwise the target is outside that increasing run, so keep the right portion.

If the low value is greater than the middle value, the right portion is the increasing one. Keep it when the target is above the middle value and at most the value at the high index. Otherwise keep the left portion.

If the target is present, its index stays inside the range. Each step discards the middle and one portion. Distinct values make one comparison enough to name the increasing side. The steps are proportional to log n.

In [4, 5, 6, 7, 0, 1, 2], the first middle is 7. The left run 4 through 7 is increasing, and 0 is outside it, so the range becomes the right portion and the search returns index 4. The target 3 exhausts the range and returns -1. [1, 2, 3, 4] has no break, and the search for 3 returns 2. [3, 1] returns 1 for the target 1. An empty list returns -1.

## Check

The list is [4, 5, 6, 7, 0, 1, 2] and the target is 0. The first middle is 7, and 4 through 7 is increasing. Which index does the search return?

[The drill](../../../lessons/the-drill.md)
