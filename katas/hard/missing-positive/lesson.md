# Lesson: Missing positive

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The smallest missing positive is the first hole in `1, 2, 3, ...`. The list itself can mark which of those holes are filled, because any relevant answer sits between `1` and `n + 1`.

## Why it matters

Sorting finds the hole and costs more than linear time. A set of the positives is linear and easy. The seat trick does the same work with a copy and no hash table.

## How it is used

A ticket window, a missing page number, or the first unused positive id in a messy log all ask for this hole.

## On this kata

On `[1, 2, 0]` the values `1` and `2` sit in the first two seats and `0` is noise. Seat 2 is not `3`, so the answer is `3`. On `[3, 4, -1, 1]` the useful values land so seat 0 holds `1` and seat 1 does not hold `2`. On `[7, 8, 9]` nothing useful can be seated, so the answer is `1`.

## Check

On `[7, 8, 9]`, why is the answer `1` rather than `4` or `10`?

[The drill](../../../lessons/the-drill.md)
