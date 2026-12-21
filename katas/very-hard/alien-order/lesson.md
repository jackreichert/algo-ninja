# Lesson: Alien order

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Neighboring words yield directed edges between letters. A ready letter has no edge still pointing at it. Always append the smallest ready letter.

## Why it matters

Any topological order can be valid. The ordinary alphabet breaks ties, so the result is one string, not a list of orders.

## How it is used

Recovering a collation from a sorted dictionary, ordering job names from a sorted log, and alien-alphabet puzzles all read edges from adjacent words.

## On this kata

`wrt` before `wrf` says `t` before `f`. `wrf` before `er` says `w` before `e`. `er` before `ett` says `r` before `t`. `ett` before `rftt` says `e` before `r`. The only order is `w`, `e`, `r`, `t`, `f`.

## Check

Why does `["z", "x"]` return `zx` rather than `xz`?

[The drill](../../../lessons/the-drill.md)
