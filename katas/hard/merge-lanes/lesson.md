# Lesson: Merge lanes

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A heap holds the next unused value of each nonempty lane. The smallest heap entry is the next merged value.

## Why it matters

Scanning every lane to find the smallest head repeats work. A heap makes the smallest head available and updates only the lane that moved.

## How it is used

Merging timestamped logs, combining sorted shards, and a k-way merge of runs all keep one head per lane.

## On this kata

On `[[1, 4, 5], [1, 3, 4], [2, 6]]`, the first heads are 1, 1, and 2. Take a 1, then the other 1, then 2. The lanes then offer 4, 3, and 6. The merged order continues `3, 4, 4, 5, 6`.

## Check

Why is an empty lane absent from the heap rather than stored as a missing head?

[The drill](../../../lessons/the-drill.md)
