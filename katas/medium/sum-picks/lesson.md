# Lesson: Sum picks

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A depth-first search builds combinations in sorted order. Reuse is allowed by staying on the same coin. Skipping ahead is how the next different coin begins.

## Why it matters

If any order were a new answer, the caller would see the same multiset many times. Forcing nondecreasing order makes each multiset appear once, already in the required list order.

## How it is used

A cashier making an amount from unlimited denominations, a score built from repeatable point values, and a recipe that may repeat an ingredient all want each multiset once.

## On this kata

On coins `2, 3, 6, 7` and target 7, the search emits `[2, 2, 3]` and then `[7]`. It does not emit `[2, 3, 2]` or `[3, 2, 2]`. Target 1 with only a 2 emits nothing. Target 0 emits one empty combination before any coin is chosen. An unsorted input is sorted in a copy, so the caller's list stays as it arrived.

## Check

Why is the answer for target 0 a list that holds one empty list, rather than an empty list?

[The drill](../../../lessons/the-drill.md)
