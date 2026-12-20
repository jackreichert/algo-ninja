# Lesson: Plain search

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Binary search finds one target in a sorted list by cutting the remaining range in half at every comparison.

The list holds distinct integers in increasing order. The result is the zero-based index of the target, or -1 when the target is absent. An empty list returns -1. The values are distinct, so a match is the only match.

## Why it matters

A scan from the left finds the target, and on a short list it is the simpler program. The list may hold a hundred thousand values. The contract asks for time proportional to log n and constant extra memory. A linear scan ignores the order the caller already established. Sorting again would rebuild an order that is already there.

## How it is used

A dictionary lookup opens to the middle of the remaining pages and discards the half that cannot contain the word. A version history sorted by number finds a commit the same way. A sorted table of prices finds a quote without reading every row.

## On this kata

Keep a closed index range, from a low index through a high index, that still might contain the target. Start with the whole list. If the low index passes the high index, the range is empty. Return -1.

Take the middle index as the low index plus half the distance to the high index, so the middle stays inside the range. If the middle value is the target, return that index. If the middle value is smaller, every index at or left of the middle is also too small, because the list increases. Move the low index just right of the middle. If the middle value is larger, move the high index just left of the middle.

If the target occurs, its index stays inside the closed range. Each step throws away the middle and at least half of what remains. The only stored state is the two ends. The list is not modified.

In [1, 3, 5, 7, 9], the search for 7 starts at middle index 2, where the value is 5. Because 5 is less than 7, the low index becomes 3. The next middle is index 3, the value is 7, and the search returns 3.

The search for 2 sees 5, then 1, then 3, and the range becomes empty, so it returns -1. An empty list starts empty and returns -1. The list [4], searching for 4, matches at the only middle and returns 0.

## Check

The list is [1, 3, 5, 7, 9] and the target is 7. The first middle value is 5. What index does the search return?

[The drill](../../../lessons/the-drill.md)
