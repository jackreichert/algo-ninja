# Lesson: Grid fill

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Grid fill completes a 9 by 9 digit grid. Each row, column, and 3 by 3 box must contain the digits 1 through 9 once. Zeros are the empty cells.

## Why it matters

A timetable, a seating chart, and a roster all break when one label repeats inside a row, a column, or a block. Filling the blanks without moving the clues is the same search.

## How it is used

Scan the empty cells. Try a digit that is missing from that row, column, and box. If the rest of the board cannot be finished, erase the digit and try the next one.

## On this kata

The sample keeps the clue 5 in the top left. The zero next to it becomes 4. The finished rows are the nine lines in the prompt.

## Check

Why can a digit be missing from a row and still be illegal in an empty cell of that row?

[The drill](../../../lessons/the-drill.md)
