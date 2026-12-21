# Lesson: Board words

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A trie is a tree of prefixes. Backtracking walks the board and the trie together, and it marks a cell until that branch returns.

## Why it matters

Searching one word at a time repeats the same opening letters.

## How it is used

A dictionary of street names on a puzzle board, a boggle tray, and a banned-word scan over a grid all want the shared prefixes.

## On this kata

On the sample board, `oath` is the path `o` at the top left, `a` beside it, `t` below that `a`, and `h` below the `t`. `eat` starts at the `e` on the right of the second row, steps left to `a`, then left to `t`. `rain` would need a diagonal into `a`, which is not a step.

## Check

Why does finding `oath` not also return `oa` unless `oa` is in the word list?

[The drill](../../../lessons/the-drill.md)
