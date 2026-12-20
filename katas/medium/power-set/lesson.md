# Lesson: Power set

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The power set of distinct values is every subset, including the full collection and the empty subset. Each value is either in a subset or out of it. Those choices are independent, so n values produce 2^n subsets.

Inside a subset, values stay in input order. Two subsets are compared at the first input value they disagree on. The subset that contains that value comes first. The full list is therefore first, and the empty subset is last.

## Why it matters

A fixed nest of loops lists subsets only up to a fixed size. Generating every sequence and deleting duplicates still has to be sorted into this comparison. The contract bounds n by 16, so 65,536 subsets is acceptable, and each subset must appear once, already in order.

The order is the order of decisions. Decide the leftmost value first, and try "in" before "out."

## How it is used

A configuration tool lists every combination of a handful of feature flags. Under the include-first rule, the combination that turns every flag on is first.

A subset-sum search walks the power set of a short list of weights. Each subset is one candidate total. The empty subset contributes 0.

A small experiment enumerates every subset of treatments. The same input always prints the full set first and the empty set last.

## On this kata

Leave the input unchanged. The values are distinct. The empty input has one subset, the empty list. A single value v yields the subset holding v, then the empty subset.

Walk the input from left to right, carrying the subset chosen from the prefix so far. At the current index, include the value first and exclude it later. When the index passes the end, emit a copy of the current subset. The copy matters because the same list is rewritten for the next branch.

The current list is a subset of the decided prefix, written in input order, and every subset of that prefix appears once. At the first value where two subsets differ, the one that contains it was emitted on the include branch.

On input 1, 2 the include branch emits 1, 2 and then 1. The exclude branch emits 2 and then the empty subset. The subsets that hold only 1 and only 2 disagree on the input value 1, so 1 comes first. Reversing the input reverses those singletons. On input 1 the result is the subset 1, then the empty subset.

Each value appears in half of the subsets, so the result contains n times 2^(n - 1) element references. For three values that is 12. Time and memory follow that size, because the whole family is returned. Yielding one subset at a time would leave only a path of length at most n in the generator, until the caller chose to keep every subset.

## Check

The input is 1, 2. Why does the subset that holds only 1 come before the subset that holds only 2?

[The drill](../../../lessons/the-drill.md)
