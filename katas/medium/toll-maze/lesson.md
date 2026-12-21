# Lesson: Toll maze

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The cost so far is a distance. Entering a 0 is a free edge. Entering a 1 is an edge of weight 1. A deque explores free edges first.

## Why it matters

A plain step count ignores the toll. A heap works, but the weights are only 0 and 1, so the deque keeps the same order a heap would.

## How it is used

A maze of free tiles and toll tiles, a robot that prefers smooth cells, and any grid whose cells cost 0 or 1 use this walk.

## On this kata

On `[[0, 0, 0], [1, 1, 0]]`, the start is 0. The top row stays 0 all the way to the corner, then the last step down is also 0. The cost stays 0. The ones on the bottom never need to be entered.

## Check

Why does `[[1]]` cost 1 rather than 0?

[The drill](../../../lessons/the-drill.md)
