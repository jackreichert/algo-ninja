# Lesson: Queue rebuild

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Place people from tallest to shortest. When a person is inserted, the queue so far is exactly the set of people who count toward `in_front`, so the index is `in_front`.

## Why it matters

Searching the full permutation is factorial. The height order removes the people who do not affect the count.

## How it is used

A photo line reconstructed from height and a count of taller-or-equal people in front has this shape.

## On this kata

Sorted by height, the sample inserts `[7, 0]`, then `[7, 1]`, then `[6, 1]`, then `[5, 0]` at the front, then `[5, 2]`, then `[4, 4]`. The queue becomes `[[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]]`.

## Check

Why can `[5, 0]` end up in front of `[7, 0]` even though `7` is taller?

[The drill](../../../lessons/the-drill.md)
