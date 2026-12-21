# Lesson: Counted thread

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The count of ways to form each prefix of `word` grows when `text` offers the next letter. Skipping a letter is free: the old counts stay.

## Why it matters

A boolean 'does this subsequence exist' collapses the three ways to spell `rabbit` into one yes. The contract wants the number of index choices.

## How it is used

Counting how many ways a typed word sits inside a longer log, how many times a motif embeds in a sequence, and how many alignments spell a password from a character stream all want this count.

## On this kata

On `rabbbit` and `rabbit`, the three `b`s each offer a way to place the two `b`s the word needs. After those choices, `i` and `t` line up in only one way each. The total is 3. The empty word never enters that row: it returns 1 immediately.

## Check

Why is `counted_thread('aaa', 'aa')` equal to 3 and not 1?

[The drill](../../../lessons/the-drill.md)
