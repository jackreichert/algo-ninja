# Lesson: Hull points

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Andrew's monotone chain builds the lower hull and the upper hull from points sorted by x. A non-left turn is popped, which drops both right turns and collinear midpoints. The chain is then rotated to the required start.

## Why it matters

Checking every pair of edges is unnecessary once the points are ordered. Each point is pushed once and popped once on each chain.

## How it is used

A fence around a set of sites, the outer corners of a point cloud, or the visible boundary of a shape given as points is this hull.

## On this kata

The square's corners are `[0, 0]`, `[2, 0]`, `[2, 2]`, and `[0, 2]`. `[1, 1]` never survives a chain. The diagonal's middle point makes a zero cross product, so it is popped, and the hull is `[0, 0]`, `[2, 2]`.

## Check

On the square, why does the result start at `[0, 0]` rather than at `[0, 2]`?

[The drill](../../../lessons/the-drill.md)
