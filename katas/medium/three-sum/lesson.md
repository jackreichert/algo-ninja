# Lesson: Three sum

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Three sum lists every triple of values, taken from three different positions, that adds to zero.

The result lists each triple of values once. Inside a triple, and among triples, the values run from smallest to largest. A value may appear twice, or three times, only when the input holds that many copies. The input stays unchanged. If nothing qualifies, the result is empty.

## Why it matters

Three nested loops inspect every index triple. Three thousand values make the cube of that length far too large. The aimed bound is proportional to n squared.

Sorting makes that bound possible. After a sort, the two partners of a fixed value are found by moving two ends inward. Duplicate values also sit together, so a repeated triple can be skipped as it appears.

## How it is used

A set of measured charges asks which three readings cancel. A portfolio tool asks which three notionals sum to a flat book. Some geometry tests ask whether three numbers have a fixed sum, and the same ordered search applies.

## On this kata

Sort a copy. For each index i, skip the value if it equals the value just before it. That first member has already been tried. Otherwise the partner sum is the opposite of the fixed value. Place one end just after i and the other end on the last index.

If the ends sum to the needed amount, record the three values and move each end past copies of the value it just used. If the sum is too small, move the left end right. The right-end value is the largest partner still available, and it was already too small. If the sum is too large, move the right end left.

Every unrecorded partner pair for this fixed value still sits between the ends.

Walk [-1, 0, 1, 2, -1, -4]. The sorted copy is [-4, -1, -1, 0, 1, 2]. The fixed value -4 finds no partners. The first -1 needs partners that add to 1. The ends start on the second -1 and on 2, and their sum is 1, so record [-1, -1, 2]. The ends then sit on 0 and 1, and their sum is 1, so record [-1, 0, 1]. The second -1 repeats the first, so it is skipped. The result is [[-1, -1, 2], [-1, 0, 1]].

[0, 0, 0] records [0, 0, 0] once, and four zeros still record that one triple. [-2, 0, 0, 2, 2] records only [-2, 0, 2]. [] and [1, 2, 3] record nothing.

The sort is n log n. The end movements over every i are proportional to n squared.

## Check

The sorted copy is [-4, -1, -1, 0, 1, 2], and the fixed value is the first -1. The ends sit on the second -1 and on 2. Which triple is recorded?

[The drill](../../../lessons/the-drill.md)
