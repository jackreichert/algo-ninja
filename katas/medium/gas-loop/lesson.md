# Lesson: Gas loop

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A failed stretch cannot hide a working start. Reset the candidate to the station just after the tank goes negative. The totals say whether any start exists.

## Why it matters

Whatever fuel you saved before a failure is not available to a start inside the failed stretch, and the failure proves that stretch cannot support itself. The next station is the first one that might.

## How it is used

A delivery ring with fuel stops, a circular bus route with a range limit, and a lap that must return to its start on one tank all ask for this index.

## On this kata

Diffs on the first sample are `-2, -2, -2, 3, 3`. The tank fails through index 2, so the candidate becomes 3, and the remaining `3 + 3` never fails. The total is 0, so 3 works. The second sample totals less than 0, so the answer is `-1` even though one leg is positive. `[5]` against `[4]` starts at 0. `[1, 1]` against `[1, 1]` also starts at 0, arriving empty and still completing.

## Check

Why is index 0 not a valid start on `[1, 2, 3, 4, 5]` with costs `[3, 4, 5, 1, 2]`?

[The drill](../../../lessons/the-drill.md)
