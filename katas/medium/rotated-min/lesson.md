# Lesson: Rotated minimum

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

In a rotated unique sorted list, one half is still ordered. The minimum lives in the half that contains the drop, or at the front when there is no drop.

## Why it matters

A linear scan finds the minimum, but the rotation still leaves enough order to throw away half the list each time.

## How it is used

A circular buffer of sorted timestamps, a rotated calendar of unique ids, and the pivot of a rotated search all start by finding this value.

## On this kata

On `[3, 4, 5, 1, 2]`, the middle value 5 is larger than the right end 2, so the minimum is to the right of 5. The window becomes `[1, 2]`. The middle is now 1, which is smaller than 2, so the window closes on 1.

## Check

On `[1, 2, 3]`, why is the answer the first value rather than a value in the right half?

[The drill](../../../lessons/the-drill.md)
