# Lesson: Quarter turn

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A quarter turn rotates a square grid 90 degrees clockwise. The grid has n rows and n columns. The top row turns onto the right edge, and the old left edge arrives at the top. Every value moves. The side length stays n.

A value at row r and column c lands at row c and column n - 1 - r. Rows and columns are numbered from 0. The same motion reads old column c from the bottom row up to the top row and writes that list as new row c.

## Why it matters

Copying each row straight across leaves the grid unturned. Reversing each row moves values only inside that row. After a clockwise quarter turn, the old top-left value sits at the top of the last column, which uses a cell from another row.

The coordinate rule reads each source cell once and writes each destination once. The caller asked for a new grid, so the extra memory is the output. The input and its row lists stay as they were.

## How it is used

An image editor rotates a square bitmap by this map. A puzzle board turns clockwise under the same rule. A graphics pass turns a block of samples before a later pass reads rows. A ragged block is refused.

## On this kata

If the grid is empty, return an empty grid. If any row has a length different from the number of rows, raise the error the contract names. A single cell is a square of side 1. It stays that cell, because row 0 and column 0 map to row 0 and column 0.

Otherwise allocate a new n by n grid. For each row r and column c, write the old value into row c and column n - 1 - r of the new grid. One pass over the cells does the whole turn.

Take `[[1, 2], [3, 4]]`, so n is 2. The value 1, at row 0 column 0, moves to row 0 column 1, the top of the last column. The value 3, at row 1 column 0, moves to row 0 column 0. The value 2 moves to row 1 column 1. The value 4 moves to row 1 column 0. The result is `[[3, 1], [4, 2]]`. Old column 0 from bottom to top is 3 then 1, which is the new top row.

The pass looks at each cell once, so the time follows n squared, and n is at most 200.

## Check

In `[[1, 2], [3, 4]]`, which new row and column receive the value 2?

[The drill](../../../lessons/the-drill.md)
