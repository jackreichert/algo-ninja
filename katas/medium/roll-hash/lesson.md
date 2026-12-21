# Lesson: Roll hash

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Treat the window as a number in a fixed base. Slide it by removing the high character and appending the next one. Equal hashes are suspects, confirmed by a slice compare.

## Why it matters

Comparing every alignment is correct and repeats characters. The hash rejects most alignments in constant time, and the confirm step keeps the answer exact.

## How it is used

Finding a short token in a log, a motif in a text, and any search that must report every overlap can roll a hash this way.

## On this kata

In `ababa`, the window `aba` matches at 0. The next full window starts at 1 and is `bab`. The one at 2 is `aba` again. Both starts are recorded.

## Check

Why does `aaaa` with needle `aa` return three indexes rather than two?

[The drill](../../../lessons/the-drill.md)
