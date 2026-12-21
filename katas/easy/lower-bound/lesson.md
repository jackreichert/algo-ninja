# Lesson: Lower bound

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A binary search keeps the leftmost index that might be the first value greater than or equal to the target. The right edge stays just past the window.

## Why it matters

A left-to-right scan is correct and linear. The sorted order already tells you which half cannot contain an earlier answer.

## How it is used

Inserting into a sorted shelf, finding the first log time that is at least a deadline, and locating the start of a duplicate run all ask for this index.

## On this kata

On `[1, 2, 2, 3]` with target 2, the middle starts at index 1, value 2, which is large enough, so the right edge moves to 1. The window is then empty at index 1. That is the first 2, not the second. Target 4 never finds a large enough value, so the left edge walks to 4.

## Check

On `[1, 2, 2, 3]` with target 2, why is index 2 not the answer?

[The drill](../../../lessons/the-drill.md)
