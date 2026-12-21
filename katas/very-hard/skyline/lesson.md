# Lesson: Skyline

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A left-to-right sweep keeps the multiset of active heights. The skyline records a point only when the maximum active height changes. The right edge leaves the multiset at `right`.

## Why it matters

Painting every building into an array of columns breaks when the coordinates are large. The events are only the corners, so the work follows the number of buildings.

## How it is used

A city outline, a stacked reservation of heights, or any upper envelope of flat-topped slabs is this silhouette.

## On this kata

On the sample, `x = 2` raises the ground to `10`, and `x = 3` raises it to `15`. At `x = 7` the `15` ends and `12` is the new max, so the point is `[7, 12]`. `x = 9` removes `10` and changes nothing. `x = 12` falls to `0`. `x = 15` rises to `10`. `x = 19` adds `8` under that `10` and is skipped. `x = 20` leaves `8`, and `x = 24` returns to `0`.

## Check

Why is there no point at `x = 9` or `x = 19` in the sample?

[The drill](../../../lessons/the-drill.md)
