# Lesson: Sign ways

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

One sign choice splits the list into a plus group and a minus group. The plus group has a forced sum, so the sign problem is a 0-1 subset count.

## Why it matters

Trying both signs is exponential. The half-sum turns the question into one row that uses each value once.

## How it is used

A balance scale that must put every weight on one side, a team split with a point difference, and a ledger of adjustments that are each either a credit or a debit all have this shape.

## On this kata

On five 1s with target 3, the total is 5. `5 + 3` is 8, so the plus group sums to 4. That is four 1s, and the leftover 1 is negative. There are five such groups. On `[1]` with target 2, 2 is farther than the total, so the count is 0.

## Check

Why does `sign_ways([1, 2], 2)` return 0 even though 2 itself is in the list?

[The drill](../../../lessons/the-drill.md)
