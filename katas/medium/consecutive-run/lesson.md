# Lesson: Consecutive run

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A consecutive run is a block of integers with no hole, ignoring duplicates and ignoring list order. Its length is how many distinct values it holds.

## Why it matters

Sorting the list finds every run and costs more than linear time. A set lets each run be measured from its smallest value only.

## How it is used

A streak of badge numbers, consecutive seat ids, or a cluster of error codes one apart all want this length.

## On this kata

On `[100, 4, 200, 1, 3, 2]` the set holds those six numbers. `1` has no `0`, so it starts a walk through `2`, `3`, and `4`. The walk stops before `5`. The length is 4. `100` and `200` start walks of length 1.

## Check

Why is the length of `[1, 1, 1]` equal to 1 rather than 3?

[The drill](../../../lessons/the-drill.md)
