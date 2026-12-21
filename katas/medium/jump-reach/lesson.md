# Lesson: Jump reach

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The reachable prefix is a single farthest index. Every index up to that farthest index can be a place you stand, and nothing beyond it can.

## Why it matters

Trying every leap from every index repeats work. The only fact the next index needs is whether the window still covers it.

## How it is used

A board game that asks whether the last square is reachable, a packet that may skip ahead by a window, and a level map of jump pads all collapse to this farthest index.

## On this kata

On `[3, 2, 1, 0, 4]` the farthest reach grows to 3 and never to 4. Index 3 holds 0, so standing there does not help. Index 4 is past the farthest reach, so the answer is false. On `[2, 0, 0]` index 0 leaps to the end immediately.

## Check

Why is `[2, 0, 0]` true when the last two cells are zeros?

[The drill](../../../lessons/the-drill.md)
