# Lesson: Keep apart

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The current part stays open until every letter inside it has shown its last copy. The moment the index catches that farthest copy, the part can close, and closing it early is what leaves room for more parts.

## Why it matters

A later cut would only merge two legal parts. An earlier cut would split a letter. The first time the scan meets the running last index is the earliest legal cut.

## How it is used

A label printer that must keep each letter on one sticker, a chapter split that cannot separate repeated markers, and a tape cut that respects recurring symbols all want these lengths.

## On this kata

`"ababcbaca"` is the first nine characters, because the opening `a` returns at the end of that stretch. The next part is seven, and the last is eight. `"aba"` has its last `a` at the end, so the only length is 3. `"ab"` cuts after each new letter. `"a"` is one part of length 1.

## Check

Why is `"aba"` a single part of length 3 rather than three parts of length 1?

[The drill](../../../lessons/the-drill.md)
