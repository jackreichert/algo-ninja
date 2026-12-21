# Lesson: Filled rectangle

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each row is the base of a histogram. The bar height is the number of consecutive ones ending at that row. The largest rectangle in any of those histograms is the largest rectangle in the grid.

## Why it matters

A rectangle of ones has a bottom row. On that row it is exactly a rectangle under the histogram of vertical runs. Searching widths and heights separately repeats work the stack already does.

## How it is used

A seating chart, a farmland mask, and a binary image that wants the largest solid block all reduce to a histogram once you pick the bottom row.

## On this kata

On the sample, the third row has heights `3, 1, 3, 2, 2`. The three bars of height at least 2 on the right form a rectangle of area 6. The fourth row drops the middle bars back to 0. `[["0"]]` never grows a bar. The 2 by 2 block is a histogram of two bars of height 2, area 4.

## Check

On the sample grid, why is 6 a better answer than the square area 4?

[The drill](../../../lessons/the-drill.md)
