# Lesson: Long palindrome

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Every palindrome is an expansion around a center. Scanning centers from the left and keeping a strictly longer slice selects the earliest longest palindrome.

## Why it matters

Replacing on a tie can swap `bab` for `aba`. The contract wants the one that starts first, which is the one found first when centers move left to right.

## How it is used

A highlight of the longest mirrored phrase, a DNA motif that reads the same backward, and a UI that selects the longest palindromic token all need the slice, not only the length.

## On this kata

On `babad`, the center on the first `a` grows to `bab`, length 3. The center on the middle `b` grows to `aba`, also length 3, and it does not replace `bab`. On `cbbd`, the center between the two `b`s grows to `bb` and beats the single letters.

## Check

Why does `long_palindrome('ac')` return `a` and not `c`?

[The drill](../../../lessons/the-drill.md)
