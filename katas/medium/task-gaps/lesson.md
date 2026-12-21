# Lesson: Task gaps

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The most frequent letter sets a frame of `gap + 1` slots, repeated until its last copy. Other letters that are equally frequent occupy the last frame instead of idle slots.

## Why it matters

Simulating a heap of cooldowns also works. The frame formula is the same bound without building the schedule.

## How it is used

A worker that must rest `gap` slots between repeats of one job, while other jobs can sit in those slots, wants this length.

## On this kata

Six tasks, three `A` and three `B`, gap `2`: `hot` is `3` and `ties` is `2`. `(3 - 1) * 3 + 2` is `8`, which is longer than `6`. With gap `0` the formula is `4`, and the task count `6` wins. An empty list returns `0` before the formula.

## Check

Why is the gap-`2` schedule `8` rather than `6`?

[The drill](../../../lessons/the-drill.md)
