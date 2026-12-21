# Lesson: Merge blocks

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Merging blocks replaces every chain of touching coverage periods with one period that covers the whole chain.

A block is a closed stretch of time. The start and the end both count, and a block may start and end at the same instant. Two blocks touch when they share even one instant. (1, 4) and (4, 5) share time 4, so they become (1, 5). (1, 4) and (5, 6) share nothing, so they stay apart. A chain counts too. If A meets B and B meets C, the three blocks are one stretch even when A does not meet C.

## Why it matters

Comparing every pair is too slow at ten thousand blocks, and a pair test misses a chain. A scan of the input in arrival order also fails. The list may be unsorted. In [(1, 4), (0, 4)] the later pair starts earlier and swallows the first.

Sort by start time. A chain then sits together, and one left-to-right scan can fold it.

## How it is used

An on-call roster collapses overlapping shifts into the stretches when somebody is actually covering. A calendar does the same for busy time. A compiler merges live ranges of a variable when those ranges touch, so one allocation covers a chain of uses.

## On this kata

Reject a block whose end is less than its start. An empty list returns an empty list. Otherwise sort by start time and scan once.

The first block opens a stretch. If the next start is greater than the stretch's end, the blocks share no time. Emit the stretch and open a new one. Otherwise the stretch's end becomes the later of the two ends. The next start is compared with that merged end, so a block that touches only the latest piece still joins the whole chain.

Emitted stretches are final. Later blocks start even later, already past the emitted end.

Walk [(1, 3), (2, 6), (8, 10), (15, 18)]. The second block starts at 2, inside a stretch that ends at 3, so the end moves to 6. (8, 10) starts after 6, and (15, 18) starts after 10. The result is [(1, 6), (8, 10), (15, 18)].

(1, 4) and (4, 5) share time 4 and become [(1, 5)]. After sorting, (0, 4) comes before (1, 4) and absorbs it, so [(1, 4), (0, 4)] becomes [(0, 4)].

Sorting sets the time, proportional to n log n. The scan is linear.

## Check

In [(1, 3), (2, 6), (8, 10), (15, 18)], the first two blocks become one stretch. What end time does that stretch keep?

[The drill](../../../lessons/the-drill.md)
