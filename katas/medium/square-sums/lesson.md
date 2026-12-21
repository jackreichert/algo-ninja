# Lesson: Square sums

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The fewest squares that sum to `n` is one plus the fewest squares that sum to `n` minus a chosen square. The row keeps the best choice.

## Why it matters

The largest square under 12 is 9, and 12 - 9 is 3, which takes three 1s, for four squares. Three 4s are fewer. Greedy loses.

## How it is used

Making change in square tokens, packing a length with square tiles, and a puzzle that scores by the number of square pieces all want the fewest pieces.

## On this kata

On 12 the row tries 1, 4, and 9. Removing 4 leaves 8, and 8 itself is two 4s, so 12 becomes three 4s. Removing 9 leaves 3, which is three 1s, and that pile is worse. The cell stores 3. On 13, removing 9 leaves 4, which is one square, so the cell stores 2.

## Check

Why is `square_sums(12)` equal to 3 when 9 is the largest square that fits?

[The drill](../../../lessons/the-drill.md)
