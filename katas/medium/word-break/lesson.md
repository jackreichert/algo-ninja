# Lesson: Word break

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A prefix is breakable when it ends on a dictionary word and the prefix before that word is breakable. The whole string is the last prefix.

## Why it matters

The longest match at the start of `cars` is `car`, and then `s` is stuck. `ca` plus `rs` works. The row has to remember more than one way to reach an index.

## How it is used

A tokenizer with a fixed dictionary, a domain that might be several words glued together, and a caption splitter all ask whether a segmentation exists.

## On this kata

On `leetcode`, index 4 is reachable because `leet` is a word and index 0 was reachable. Index 8 is reachable because `code` matches and index 4 was reachable. On `catsandog`, no chain of dictionary words lands on the final index.

## Check

Why is `word_break('cars', ['car', 'ca', 'rs'])` true when the longest first word leaves an `s` that is not in the dictionary?

[The drill](../../../lessons/the-drill.md)
