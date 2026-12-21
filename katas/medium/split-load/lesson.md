# Lesson: Split load

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Search the numeric answer. For a candidate largest sum, pack the weights from left to right and count the pieces.

## Why it matters

The cuts are many. The limit is a single integer, and once a limit works every larger limit works too.

## How it is used

Splitting a book onto a fixed number of shelves, dividing a route into contiguous days, and loading a ferry with a cap on the heaviest day all ask for this minimum.

## On this kata

On `[7, 2, 5, 10, 8]` with 2 parts, a limit of 18 packs `7+2+5` and `10+8`. A limit of 17 cannot place `10` and `8` together, and `7+2+5` already used the first piece, so a third piece appears. The smallest working limit is 18.

## Check

Why can the answer be larger than the heaviest weight even when `parts` is greater than 1?

[The drill](../../../lessons/the-drill.md)
