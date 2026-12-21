# Lesson: Twin median

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A binary search picks how many values the shorter list contributes to the lower half. The longer list contributes the rest. The cut is valid when both sides are ordered across it.

## Why it matters

Merging is linear and already optimal for a full merge, but the median needs only the middle. Halving the shorter list finds that middle in logarithmic compares.

## How it is used

Two sorted score lists, two ranked feeds, or any pair of ordered runs want the middle of the union without building it.

## On this kata

On `[1, 2]` and `[3, 4]` the lower half takes both values from the first list and none from the second. The left edge is `2` and the right edge is `3`, so the even median is `2.5`. On `[1, 3]` and `[2]` the lower half of three values ends on `2`. On `[]` and `[1]` the only value is the median.

## Check

On `[1, 2]` and `[3, 4]`, why is the answer `2.5` rather than `2` or `3`?

[The drill](../../../lessons/the-drill.md)
