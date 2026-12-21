# Lesson: Sealed region

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Flood from every border `O`. Those cells are safe. Any `O` the flood never reached is sealed and becomes `X`.

## Why it matters

Checking each `O` with its own search repeats the border walk. One flood from the border classifies every region.

## How it is used

Capturing enclosed stones, filling a walled courtyard, and clearing inland lakes that do not touch the map edge all use this mark.

## On this kata

In the 3 by 3 frame, the border is all `X`, so the flood marks nothing. The center `O` is unmarked and becomes `X`. The single `O` is on the border, so the flood marks it and it stays.

## Check

Why does a single border `O` stay `O` while the framed center does not?

[The drill](../../../lessons/the-drill.md)
