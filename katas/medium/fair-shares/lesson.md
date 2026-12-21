# Lesson: Fair shares

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each rising step to the right adds one share above the left neighbor. Each rising step to the left adds one share above the right neighbor. A child who rises both ways keeps the stricter of the two.

## Why it matters

A single direction misses a peak that is defined by the other side. Taking the max of the two directions satisfies both neighbors without inventing a third constraint.

## How it is used

A bonus row, a seating reward that must beat a higher-rated neighbor, and a line of prizes with local comparisons all want this minimum total.

## On this kata

`[1, 0, 2]` becomes `2, 1, 2`, total 5. `[1, 2, 2]` becomes `1, 2, 1`, total 4, because the last pair is a tie and the right-to-left pass does not add a share. `[3, 2, 1]` becomes `3, 2, 1` only after the backward pass. An empty row is 0.

## Check

Why is the total for `[1, 2, 2]` equal to 4 and not 5?

[The drill](../../../lessons/the-drill.md)
