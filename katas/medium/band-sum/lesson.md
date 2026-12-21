# Lesson: Band sum

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A slice sums to `target` when two prefix sums differ by `target`. A map from prefix sum to how often it has been seen counts those slices as you walk.

## Why it matters

Checking every pair of endpoints is quadratic. The map turns the left endpoint into a lookup.

## How it is used

A ledger of daily gains and losses, a sensor trace that may fall, or a scoreboard with penalties can all ask how many windows hit a total.

## On this kata

On `[1, 1, 1]` with target `2`, the prefixes are `1`, `2`, and `3`. The prefix `2` matches the starting `0`, and the prefix `3` matches the earlier `1`. That is two slices. The empty input never takes a step, so it stays `0`.

## Check

On `[1, 2, 3]` with target `3`, which two slices are counted, and why is `[1, 2, 3]` not one of them?

[The drill](../../../lessons/the-drill.md)
