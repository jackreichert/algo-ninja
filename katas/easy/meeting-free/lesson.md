# Lesson: Meeting free

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

After a sort by start, the schedule is free exactly when each interval starts strictly after the previous one ends.

## Why it matters

Thin schedule asks how many to delete. Here any conflict answers the question, so the scan can stop at the first overlap.

## How it is used

A room check before booking, a dock that must be empty of overlap, or a gate list that rejects a shared minute all ask this yes or no.

## On this kata

`[[0, 30], [5, 10], [15, 20]]` sorted is unchanged, and `5 <= 30`, so it is false. `[[7, 10], [2, 4]]` sorts to `[2, 4]` then `[7, 10]`. `7 <= 4` is false, so the schedule is free. The empty list never finds a pair.

## Check

Why is `[[1, 2], [2, 3]]` not free, while `[[1, 2], [3, 4]]` is?

[The drill](../../../lessons/the-drill.md)
