# Lesson: Stop budget

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Layered Bellman-Ford keeps one price list per number of flights used. Round `r` may add one flight onto the prices from round `r - 1`.

## Why it matters

Writing a new price back into the same list lets a cycle or a long chain spend several flights inside one round. The stop limit would be a fiction.

## How it is used

A fare search with a cap on connections, a delivery route that may change trucks only twice, and a network hop limit all have this shape.

## On this kata

On the sample, round 1 can only buy `0 → 1` for 100. Round 2, which is the round allowed by one stop, can buy `1 → 3` for 600 more, total 700. `2 → 3` is not available yet because city 2 was not priced in the previous round. A third round would price city 2 and then reach city 3 for 400.

## Check

Why is 400 the wrong answer when `stops` is 1, even though that route exists?

[The drill](../../../lessons/the-drill.md)
