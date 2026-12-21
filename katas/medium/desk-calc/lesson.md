# Lesson: Desk calc

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The stack holds terms that are already resolved for `*` and `/`. Addition and subtraction only happen when the stack is summed, so they lose to multiplication.

## Why it matters

Precedence means a `+` term must wait, while a `*` must fire as soon as its right number is known. The stack is the waiting room for the terms `+` and `-` have not combined yet.

## How it is used

A desk calculator without parentheses, a spreadsheet formula of this small operator set, and a score line with multiply-before-add all evaluate this way.

## On this kata

`"3+2*2"` pushes 3, then multiplies 2 by 2, and the stack sums to 7. `" 3/2 "` truncates to 1. `"3+5 / 2"` truncates `5 / 2` to 2 and adds 3, which is 5. `"1-5/2"` divides first and then subtracts, which is `-1`.

## Check

Why is `3+2*2` equal to 7 and not 10?

[The drill](../../../lessons/the-drill.md)
