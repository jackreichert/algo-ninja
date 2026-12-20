# Lesson: Widest hold

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Two walls can hold water between them. The capacity of a pair is the distance between the walls times the height of the shorter wall. Water spills over the shorter wall, so a taller partner does not raise the capacity. Walls between the pair do not count.

For indexes `i < j`, the distance is `j - i` and the capacity is `(j - i) * min(heights[i], heights[j])`. The answer is the largest capacity among all pairs. Fewer than two walls hold nothing, so the result is 0. A negative height is invalid, even when the input has a single wall. That input raises.

In `[1, 3, 2, 5, 4]` the walls at indexes 1 and 4 stand three units apart. The shorter wall is 3. The capacity is `3 × 3 = 9`. In `[2, 1, 2]` the outer walls stand two apart and both have height 2, so the capacity is 4. The input `[5]` returns 0.

## Why it matters

Measuring every pair takes time that grows with the square of the number of walls. A row may contain a hundred thousand walls. The assignment asks for one pass and a fixed amount of extra memory.

The distance only shrinks when an end moves inward. Begin with the outermost pair, which has the greatest distance. Its capacity is limited by the shorter end. Any other pair that keeps that shorter end, and uses a wall strictly inside the far end, has a smaller distance and a height still limited by that same short wall. Its capacity is smaller. The shorter end can be retired. The taller end stays, because a later partner might be tall enough to pay for a smaller distance. Each step retires one end and keeps the best capacity in one integer.

## How it is used

A dock planner chooses two pilings for a boom. The boom's length is the distance. The load is limited by the shorter piling. Pilings between them do not change that load.

A designer scoring two bars of a histogram uses the same product. The band's area is the width times the smaller height. A later problem adds a depth above every bar. This problem scores one pair.

## On this kata

The invariant is the best capacity among pairs that used a retired end, together with the live segment. The step records the current ends, then moves the shorter end inward. Equal heights may move either end.

On `[1, 3, 2, 5, 4]` the outer capacity is 4. The short left wall retires. Indexes 1 and 4 then give `3 × 3 = 9`, the answer. On `[2, 1, 2]` the outer capacity is 4. On `[5]` the answer is 0.

Each wall is retired at most once, so the time is linear. The extra memory is a handful of integers.

## Check

At the start of `[1, 3, 2, 5, 4]`, why can the wall of height 1 be retired without missing a better pair that still uses it?

[The drill](../../../lessons/the-drill.md)
