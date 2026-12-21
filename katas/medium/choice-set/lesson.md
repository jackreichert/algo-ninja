# Lesson: Choice set

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A depth-first build takes or skips the next sorted value. Skipping a duplicate at the same depth collapses identical subsets. Each path records a copy of the chosen values.

## Why it matters

Generating every index mask and stuffing the results in a set also removes duplicates. The skip does it as it builds, in lexicographic order, without a later sort of the whole collection.

## How it is used

Unique menus from a multiset, duplicate-aware combination lists, and any power set whose input is not distinct use this skip.

## On this kata

Sorted `[1, 2, 2]` records `[]`, then takes 1 and records `[1]`, `[1, 2]`, and `[1, 2, 2]`. Back at the root it takes the first 2 and records `[2]` and `[2, 2]`. The second 2 is not started as its own root choice.

## Check

Why does `[1, 2, 2]` contain one `[1, 2]` rather than two?

[The drill](../../../lessons/the-drill.md)
