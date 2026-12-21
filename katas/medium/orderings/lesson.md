# Lesson: Orderings

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A permutation is a rearrangement that contains each input value once. There are n factorial of them: the product of n down through 1. Zero factorial is 1, so the empty list has one permutation, itself.

Two permutations are compared at the first position where they differ. The one whose value appeared earlier in the input comes first, whatever the numbers are. The first permutation in the result is the input itself.

## Why it matters

A tower of nested loops lists permutations only for one fixed length. Shuffling into a set can miss a permutation, emit one twice, and ignore input order.

Sorting each permutation into numeric order would list 3 before 8. The contract does the opposite when 8 appears first. The search must try unused values in their original order.

## How it is used

A scheduler tries every order of a handful of jobs. Seven jobs make 5,040 orders, which is the largest family this kata builds.

A test harness runs a function on every rearrangement of a short argument list. The first case is the arguments as written.

A seating chart of a small group uses the same family. A tie in priority goes to whoever was listed first.

## On this kata

Leave the input unchanged. If any value repeats, raise an error before generating. The length is at most 7, and the result contains n factorial lists.

Search by backtracking. Keep a partial permutation and a mark for each input index already used. At the next slot, scan the input from left to right and try each unused value in that order. Place it, mark it, and recurse. On the way back, clear the mark. When the partial length equals n, emit a copy, because the partial list is rewritten for the next branch.

The filled slots are a permutation of the chosen values, each index is used at most once, and the next value tried is the earliest unused input value. That scan puts the original list first.

On input 1, 2 the result is 1, 2 and then 2, 1. On input 1 the only list holds 1. The empty input yields one empty list. On input 1, 2, 3 the result begins 1, 2, 3, then 1, 3, 2, then 2, 1, 3, and it ends 3, 1, 2 and then 3, 2, 1. On input 8, 3 the result is 8, 3 and then 3, 8, because 8 stands first in the input.

Copying each finished permutation costs time proportional to n times n factorial. Beyond the result, the path and the marks are O(n). The sheet builds this search itself.

## Check

For the input 8, 3, why is 8, 3 listed before 3, 8?

[The drill](../../../lessons/the-drill.md)
