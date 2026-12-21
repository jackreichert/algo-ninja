# Lesson: Two oceans

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Reverse the flow. Cells reachable uphill from the Pacific border can drain to the Pacific. Cells reachable uphill from the Atlantic border can drain to the Atlantic. The intersection drains to both.

## Why it matters

Downhill search from every cell redoes the same paths. Each ocean is a set of sources, and one flood from those sources marks every cell that can reach it.

## How it is used

A watershed map, a roof that drains to two gutters, and a hike where you may only step to equal or lower ground all ask which points reach both sinks.

## On this kata

On the sample, `[0, 4]` is on both the top and the right borders. `[2, 2]` is not on a border, but the uphill floods from both oceans still meet there. The pairs come out sorted by row, then column. `[[1]]` is a single cell on every border, so the only pair is `[0, 0]`.

## Check

Why can `[0, 4]` reach the Atlantic without taking a step?

[The drill](../../../lessons/the-drill.md)
