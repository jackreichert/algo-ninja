# Lesson: Next order

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The next permutation is the smallest sequence that is still larger than this one. One pivot swap, then a reverse of the descending tail, builds it.

## Why it matters

Generating every permutation and sorting them is factorial. The next order only depends on the longest descending suffix.

## How it is used

A locker combination, a page of ids, or the next test case in dictionary order all want the neighbor permutation, not the whole set.

## On this kata

On `[1, 2, 3]` the pivot is `2`. It swaps with `3`, and the empty suffix stays. The result is `[1, 3, 2]`. On `[1, 1, 5]` the pivot is the second `1`. It swaps with `5`, leaving `[1, 5, 1]`. On `[3, 2, 1]` there is no pivot, so the reversed copy is `[1, 2, 3]`.

## Check

On `[1, 1, 5]`, why is the pivot the second `1` rather than the first?

[The drill](../../../lessons/the-drill.md)
