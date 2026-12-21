# Lesson: Squared sorted

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The square of an integer is that integer multiplied by itself. A square is never negative. A larger magnitude produces a larger square, whether the original integer is negative or positive.

The input is already sorted in nondecreasing order. The list of squares is not sorted until you order it. Negatives sit on the left, and their squares can be the large ones. In `[-4, -1, 0, 3, 10]` the squares are 16, 1, 0, 9, and 100. In nondecreasing order they are `[0, 1, 9, 16, 100]`. In `[-7, -3, 2, 3, 11]` both `-3` and `3` produce 9, so the ordered squares are `[4, 9, 9, 49, 121]`. An empty input yields an empty list. The original list stays as it was.

## Why it matters

Squaring every element and then running a general sort is correct. A general sort does more work than a linear pass, and the input order is a fact you can spend. The largest square in any window of the input sits at one of the two ends of that window. Those ends are the values farthest from zero inside the window.

Place one position at the left end and one at the right end. Compare the two squares. Write the larger square into the next slot at the back of a new result. Move inward the end you just used. The unused end stays. Repeat until every input element has been written once.

The same fact is a merge of two increasing runs. Read the negative part from the inside toward the left. Read the nonnegative part toward the right. Each of those readings is already sorted by square. Filling the result from the back merges them into one list.

## How it is used

A log of signed errors is stored in order of the signed value. A later plot wants the squared errors from small to large. The log is the sorted input. The plot is the ordered squares.

A sweep along a sorted coordinate list maps each coordinate through a square and then needs the mapped values in order. The two ends supply the next mapped value.

## On this kata

The invariant is the unused window and the write position. Slots to the right of the write position already hold the largest squares, in order. The step compares the squares at the two ends of the window, writes the larger one, and shrinks the window from that end.

On `[-4, -1, 0, 3, 10]` the writes from the back are 100 from 10, then 16 from -4, then 9 from 3, then 1 from -1, then 0. On `[-7, -3, 2, 3, 11]` the writes from the back are 121, then 49, then 9, then 9, then 4. Both nines appear. The input is left unchanged.

Each element is written once, so the time is linear in the length. The result holds one square per input element.

## Check

In `[-7, -3, 2, 3, 11]`, which end supplies the first square written at the back, and which input value supplies the next one?

[The drill](../../../lessons/the-drill.md)
