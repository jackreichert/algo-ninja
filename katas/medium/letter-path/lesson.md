# Lesson: Letter path

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A side-by-side step moves to a neighbor that shares a full side: up, down, left, or right. A diagonal neighbor shares only a corner, so it is not a step. A path spells a word when the cells equal the word's code points in order, one cell each, and no cell repeats. Matching is case-sensitive.

An empty word matches even on a board with no cells. A nonempty word does not match an empty board.

## Why it matters

Checking that each letter occurs somewhere ignores the steps. The letters of ABC all occur on a two-by-two board and still do not form a legal path. A diagonal step would accept that word and break the contract.

A mark that survives a failed attempt rejects a later path that needed the cell. A search with no mark accepts a path that stands on one cell twice. The mark must live for the current path and disappear when that path backs up.

## How it is used

A word-search puzzle asks whether a word sits on the grid by steps that share a side. The solver may start at any cell holding the first letter.

A Boggle-style board asks the same question and forbids revisiting a cube. That ban is the mark.

A robot on labeled tiles must spell a code by moving between tiles that share a wall. A tile used in the current attempt waits until the robot retreats.

## On this kata

Reject uneven rows, and reject a cell that is not one code point. Leave the board unchanged, so a mark lives in a separate table or is undone before you return.

Search depth-first, and stop at the first success. From every cell that holds the first code point, grow a path. When a cell has matched position i, mark it and try the four side neighbors as position i + 1. A neighbor matches when it lies on the board, is unmarked, and holds the next code point. If the path reaches the word's length, return true. After the neighbors fail, unmark the cell.

The current path matches a prefix of the word, its cells are marked, and a failed branch restores the marks. The empty word returns true before the search. A nonempty word on an empty board returns false.

On the board with rows A B and C D, ABD starts at A, steps right to B, and steps down to D, so it is true. ABC would need a step from B to C. Those cells share a corner, so the answer is false. ABA would use the first A twice. The mark blocks that, so the answer is false. The empty word on a board that holds only A is true.

A path cannot repeat a cell, so its length is at most the number of cells. The board is a few dozen cells on a side. Stop when one complete path appears. Memory is the depth plus the marks.

## Check

On the board with rows A B and C D, why does ABD succeed while ABC fails?

[The drill](../../../lessons/the-drill.md)
