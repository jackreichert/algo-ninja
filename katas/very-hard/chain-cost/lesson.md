# Lesson: Chain cost

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The table cell for a contiguous chain stores the cheapest way to multiply those matrices and no others. The last multiplication is the split you try.

## Why it matters

Left to right is only one parenthesization. The middle dimension of the last product is the one you get to choose, and the two sides do not interfere once that split is fixed.

## How it is used

Ordering tensor contractions, choosing a join order in a query planner, and parenthesizing a product of rectangular transforms all pay this cost.

## On this kata

On `[10, 20, 30]` there is one split and the cost is 6000. On `[10, 20]` there is no product and the cost is 0. On `[30, 35, 15, 5, 10, 20, 25]` the six matrices have many last-split choices. The minimum cell for the full chain is 15125.

## Check

Why does a chain of two matrices have a cost, while a chain of one matrix does not?

[The drill](../../../lessons/the-drill.md)
