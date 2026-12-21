# Lesson: Weave text

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

An interleaving is a path that consumes `left` and `right` in order and lands on every character of `text`. A cell is true when either string can supply the current character from a true neighbor.

## Why it matters

Checking the multiset of letters is not enough. `aadbbbaccc` has a plausible pile of letters and still breaks the order inside one of the sources.

## How it is used

Shuffling two playlists without reordering either, merging two logs while keeping each log's order, and a protocol that interleaves two streams all have this shape.

## On this kata

On `aabcc`, `dbbca`, and `aadbbcbcac`, the text starts with `a` from the left, another `a` from the left, then `d` from the right. The path keeps going until both sources are empty at the same moment the text ends. The false text forces a letter that the next unused character of neither source can match.

## Check

Why is `weave_text('ab', 'cd', 'abdc')` false even though it uses each letter once?

[The drill](../../../lessons/the-drill.md)
