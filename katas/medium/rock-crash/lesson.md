# Lesson: Rock crash

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The stack holds rocks whose crashes, among themselves, are already finished. A new left-mover resolves against the right-moving top, or joins the stack if the top is not coming toward it.

## Why it matters

Same-direction rocks never meet, and a left-mover already on the left is moving away. The only unresolved pair is a right-mover immediately left of a new left-mover.

## How it is used

Particles on a line, carts on a track, and any one-dimensional collision where the heavier survivor keeps its velocity have this stack.

## On this kata

`[5, 10, -5]` leaves `[5, 10]` because `-5` dies against `10`. `[8, -8]` leaves nothing. `[10, 2, -5]` lets `-5` remove `2` and then die, leaving `[10]`. `[-2, -1, 1, 2]` never finds a right-mover to the left of a left-mover, so the row is unchanged.

## Check

Why does `-5` in `[5, 10, -5]` fail to destroy the `5`?

[The drill](../../../lessons/the-drill.md)
