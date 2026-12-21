# Lesson: Majority mark

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

One candidate and a count stand in for the whole list. Matching the candidate votes for it. Any other value votes against it.

## Why it matters

A frequency map is correct and uses extra memory proportional to the distinct values. The strict majority still wins if every other value spends a vote cancelling it, so the extra map is unnecessary.

## How it is used

A stream of sensor ids, a ballot, or a log line that is more than half one code can all report that code without storing the stream.

## On this kata

On `[3, 2, 3]` the candidate starts as `3` with count 1. `2` drops the count to 0. The last `3` becomes the candidate and stays. On `[2, 2, 1, 1, 1, 2, 2]` the count hits zero in the middle, then the later `2` values rebuild it.

## Check

On `[2, 2, 1, 1, 1, 2, 2]`, why can `1` not be the value you return?

[The drill](../../../lessons/the-drill.md)
