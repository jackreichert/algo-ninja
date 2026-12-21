# Lesson: Cherry run

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Cherry run sends two collectors from the top corners to the bottom row. Each step moves down one row and at most one column. A shared cell counts once.

## Why it matters

Two workers moving through the same field, a pair of tokens on a track, and a split harvest all ask for the best joint score when a shared stop counts once.

## How it is used

Store the best score for every pair of columns. Move both collectors through the nine possible steps, skip a step that leaves the grid, and add a cell only once when the columns match.

## On this kata

The field with two 5s on the third row totals 24 from eight distinct cells. The same field with a 1 in place of the second 5 totals 20. The grid sum is not the answer when the walks cannot cover every cell.

## Check

Why does [[3, 1, 1], [2, 5, 1], [1, 5, 1], [2, 1, 1]] total 20 when the cells add up to 24?

[The drill](../../../lessons/the-drill.md)
