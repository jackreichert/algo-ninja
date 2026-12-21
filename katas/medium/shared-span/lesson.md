# Lesson: Shared span

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The longest common substring grows only on a diagonal of matches. A mismatch resets that diagonal. The answer is the largest number written, not the corner of the table.

## Why it matters

A subsequence table would keep a match after a skip. This span dies on the first mismatch, so the best length can sit in the middle of both strings.

## How it is used

Plagiarism of a copied sentence, a shared chorus inside two songs, and a duplicated stack trace all want a solid run, not a subsequence that skips words.

## On this kata

On `zxabcdezy` and `yzabcdezx`, the diagonal of `a b c d e z` reaches 6. The opening `z` of the first string only matches later `z`s for a length of 1. Nothing reaches 7, because a seventh letter would have to skip.

## Check

Why is `shared_span('ababa', 'baba')` equal to 4 and not 5?

[The drill](../../../lessons/the-drill.md)
