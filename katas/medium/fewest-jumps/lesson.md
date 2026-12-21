# Lesson: Fewest jumps

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each leap covers a window of indexes. The next leap is chosen from the farthest reach inside the current window, and you pay for it only when the window ends.

## Why it matters

Counting one leap per index overshoots the contract. The fewest leaps jump as far as the current window allows, then jump again.

## How it is used

A courier who can skip ahead a printed number of stops, a video buffer that fetches the next range in one request, and a game character with a jump length all want the fewest jumps, not the shortest distance in cells.

## On this kata

On `[2, 3, 1, 1, 4]` the first window ends at index 0, so the first leap opens a window through index 2. Inside that window, index 1 reaches the end. Hitting the end of the window spends the second leap. The answer is 2. On `[3, 1, 1, 1]` the first leap from index 0 already covers the end, so the answer is 1.

## Check

Why is `fewest_jumps([3, 1, 1, 1])` equal to 1 and not 3?

[The drill](../../../lessons/the-drill.md)
