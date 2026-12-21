# Lesson: Max chunks

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A greedy cut is legal at index `i` when the maximum of the prefix is `i`. Each such index ends one chunk, and cutting there never blocks a later cut.

## Why it matters

Trying every set of cut points is exponential. The permutation tells you the cut from the prefix maximum alone.

## How it is used

A shuffle of seat numbers, or a file of records whose ids are `0 .. n-1`, can be sorted in independent blocks. The question is how many blocks you can keep.

## On this kata

On `[1, 0, 2, 3, 4]` the max is `1` at index 0, so you cannot cut. At index 1 the max is still `1`, so the first chunk closes. Indexes 2, 3, and 4 each match their own value. That is four chunks. On `[4, 3, 2, 1, 0]` the max stays `4` until the last index.

## Check

On `[1, 0, 2, 3, 4]`, why is the first chunk `[1, 0]` rather than two chunks of one value?

[The drill](../../../lessons/the-drill.md)
