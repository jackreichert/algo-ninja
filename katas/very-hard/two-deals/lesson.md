# Lesson: Two deals

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Four numbers remember the best way to be on the first buy, the first sale, the second buy, or the second sale. Each day offers one price to each of them.

## Why it matters

Choosing every pair of non-overlapping trades is cubic. The four states collapse that search into one pass because the second trade only needs the best finished first trade.

## How it is used

A two-round trading window, or any budget that allows two closed positions and no overlapping holds, asks for this profit.

## On this kata

On `[3, 3, 5, 0, 0, 3, 1, 4]` the first sale reaches `3` by buying at `0` and selling at `3`. The second buy keeps that profit and pays `1`. The second sale at `4` finishes at `6`. On `[1, 2, 3, 4, 5]` the second sale never beats the single climb of `4`. On `[7, 6, 4, 3, 1]` every sale stays at `0`.

## Check

On `[1, 2, 3, 4, 5]`, why does a second deal not increase the profit past `4`?

[The drill](../../../lessons/the-drill.md)
