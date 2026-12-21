# Lesson: Min arrows

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Sort by end. Greedily shoot at the current end, and keep that arrow for every balloon that still covers it. The next start past that end opens a new arrow.

## Why it matters

Shooting once per balloon is too many. The earliest end is the last place an arrow can still hit the balloon that is about to leave.

## How it is used

A set of closed windows that one shot can pierce, or any batch of overlapping closed ranges hit by a point, wants this count.

## On this kata

Sorted by end, the sample is `[1, 6]`, `[2, 8]`, `[7, 12]`, `[10, 16]`. The arrow at `6` also takes `[2, 8]`. `[7, 12]` starts after `6`, so the second arrow sits at `12` and also takes `[10, 16]`. The disjoint pair needs two arrows. The empty list never shoots.

## Check

Why do `[1, 2]` and `[2, 3]` need one arrow, while `[1, 2]` and `[3, 4]` need two?

[The drill](../../../lessons/the-drill.md)
