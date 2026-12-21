# Lesson: Sorted pair

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Two indices walk inward on a sorted list. Their values are the smallest unused value and the largest unused value. The sum tells you which end cannot be part of a solution.

## Why it matters

A map from value to index is one pass and linear extra memory. The sorted order already answers the question the map was asking, so the extra memory can stay constant.

## How it is used

A price list that arrives sorted, a reservation system that asks for two seats whose fares add to a voucher, and a timeline of sorted timestamps that must bracket a duration all have this shape.

## On this kata

On `[1, 2, 4, 6]` with target 6, the ends are 1 and 6. The sum is too large, so 6 is discarded. The ends are then 1 and 4. The sum is too small, so 1 is discarded. The ends are 2 and 4, and that sum is 6. The indices are `[1, 2]`. On `[1, 2, 3, 3]` with target 4, the first match is the outer 1 and the last 3, indices `[0, 3]`.

## Check

On `[1, 2, 3, 3]` with target 4, why is `[0, 2]` not the returned pair?

[The drill](../../../lessons/the-drill.md)
