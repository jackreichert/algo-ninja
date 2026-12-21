# Lesson: Life step

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

One Life step replaces every cell from the neighbor count on the old board. Birth needs three live neighbors. Survival needs two or three.

## Why it matters

Updating the board in place mixes this step with the next one. A new board keeps the counts honest.

## How it is used

A colony simulation, a one-tick cellular rule, or a grid of lamps with the same neighbor rule all take one step this way.

## On this kata

On the sample, the top live cell sees one live neighbor and dies. Row 1 column 0 is dead and sees three live cells, so it becomes `1`. The center of row 1 sees more than three and stays `0`. The bottom middle cell sees three live neighbors and is born.

## Check

Why does the top `1` become `0` while the dead cell under the left edge becomes `1`?

[The drill](../../../lessons/the-drill.md)
