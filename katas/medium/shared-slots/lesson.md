# Lesson: Shared slots

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Two pointers walk two sorted, internally disjoint lists. The overlap of the current pair is a closed intersection when the later start is at most the earlier end.

## Why it matters

Checking every pair is quadratic. Because each list is sorted and disjoint, the interval that ends first can never meet a later interval on the other side.

## How it is used

Two calendars of free blocks, two reserved lanes, or two sorted blackout lists want the times that appear on both.

## On this kata

On `[[1, 3], [5, 9]]` and `[[2, 6], [8, 10]]`, the first pair overlaps on `[2, 3]` and the left interval ends, so the left pointer moves. `[5, 9]` then overlaps `[2, 6]` on `[5, 6]`. The right interval ends, so the right pointer moves to `[8, 10]` and the last overlap is `[8, 9]`.

## Check

Why is `[5, 6]` included even though `[5, 9]` also extends past `6`?

[The drill](../../../lessons/the-drill.md)
