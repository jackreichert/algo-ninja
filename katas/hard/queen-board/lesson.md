# Lesson: Queen board

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

One queen per row, chosen column by column, skipping a column or a diagonal that is already occupied. Each completed filling is one placement.

## Why it matters

Checking the whole board after every placement repeats attacks you already knew when you set the queen down. The column and the two diagonal indexes are exactly the attacks that reach this row.

## How it is used

A seating plan with line-of-sight rules, a puzzle that forbids shared diagonals, and any exact cover of rows by non-attacking pieces has this search.

## On this kata

For `n` 1 the only column is free, so the count is 1. For `n` 2 every choice of the second column shares a diagonal with the first, so the count is 0. For `n` 4 the search finds 2 completed boards. For `n` 8 it finds 92. For `n` 0 the board is already filled and the count is 1.

## Check

Why is `queen_board(0)` equal to 1 rather than 0?

[The drill](../../../lessons/the-drill.md)
