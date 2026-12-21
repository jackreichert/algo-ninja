# Lesson: Expression ways

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each operator is a place to split. The values of an expression are the values of its left piece combined with the values of its right piece, over every split.

## Why it matters

Left to right is only one parenthesization. The split search finds the rest, and a memo on the substring keeps repeated pieces from being redone.

## How it is used

A calculator that must report every legal grouping, or a score expression whose operators were written without parentheses, wants this list.

## On this kata

On `"2-1-1"` the split after the first `2` yields `2 - (1-1) = 2`. The split after `2-1` yields `(2-1) - 1 = 0`. On `"2*3-4*5"` the four distinct combinations of those splits are `-34`, `-14`, `-10`, and `10`.

## Check

Why does `"2-1-1"` return two values instead of the single left-to-right result `0`?

[The drill](../../../lessons/the-drill.md)
