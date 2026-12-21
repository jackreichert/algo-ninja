# Lesson: Cheap path

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each cell stores the cheapest sum of a path that ends there. That sum is the cell's own toll plus the cheaper incoming path.

## Why it matters

The path behind you only matters through its sum. Keeping the minimum, rather than every route, is enough because later tolls do not depend on which cheap path you took.

## How it is used

A delivery grid with nonnegative block tolls, a game map with step costs, and a raster that only steps east or south all want this minimum.

## On this kata

On the sample, across the top and down the right side sums to `1 + 3 + 1 + 1 + 1 = 7`. Down the left and across the bottom sums to 9. Any route through the center 5 is at least that 5 plus the corners. `[[2]]` has nowhere to walk and returns 2.

## Check

Why is 7 smaller than the path that avoids the 3 on the top row?

[The drill](../../../lessons/the-drill.md)
