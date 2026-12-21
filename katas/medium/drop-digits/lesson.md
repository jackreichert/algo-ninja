# Lesson: Drop digits

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The stack keeps the smallest left-to-right prefix you can still form. A new digit pops larger digits while removals remain, because a smaller digit in that place beats them.

## Why it matters

Removing a left digit changes the number more than removing a right digit of the same size. The first descent is the place a removal does the most good.

## How it is used

A ticket number that must shed digits and stay smallest, a score display with a delete budget, and a shortest numeric code under a deletion limit all have this stack.

## On this kata

`"1432219"` pops `4` for `3`, pops `3` for `2`, and pops a `2` for `1`, leaving `"1219"` after three removals. `"10200"` pops the leading `1` for `0`, and stripping the zero yields `"200"`. `"10"` with two removals leaves nothing, which is `"0"`. `"112"` never pops, so the last digit is the one removed and the result is `"11"`.

## Check

Why is `"11"` a better remainder of `"112"` than `"12"`?

[The drill](../../../lessons/the-drill.md)
