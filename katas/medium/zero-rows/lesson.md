# Lesson: Zero rows

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The input zeros name whole rows and whole columns. The result is a copy that blanks exactly those rows and columns.

## Why it matters

Clearing in place while scanning turns fresh zeros into extra marks, so a cell that should have stayed gets wiped. Remembering the marks first keeps the two jobs apart.

## How it is used

A spreadsheet that blanks a row and a column from each flagged cell, or a seating chart that closes a row and a file from each broken seat, has this shape.

## On this kata

On the 3 by 3 grid the only input zero is at row 1, column 1. The middle row and the middle column become zero. The four corners stay `1`. On `[[0, 1]]` both the row and column 0 are marked, so the `1` becomes `0` too.

## Check

On `[[0, 1]]`, why does the `1` become `0` even though that cell was not zero in the input?

[The drill](../../../lessons/the-drill.md)
