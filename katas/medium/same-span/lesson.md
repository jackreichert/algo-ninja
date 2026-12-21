# Lesson: Same span

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Entry `i` is the longest copy of the text's own prefix that starts at `i`. A window remembers a segment that is already known to be a prefix copy, so indexes inside it reuse earlier answers.

## Why it matters

Comparing every suffix with the prefix from scratch is quadratic. The remembered segment answers most indexes in constant time and extends only at the boundary.

## How it is used

Pattern matching, finding a repeated prefix, and building a border from a string's self-overlaps all start from this table.

## On this kata

`aabaab` at index 3 compares `aab` with `aab` and matches 3. Index 1 matches a single `a` and then sees `b` against `a`. Index 0 stays 0.

## Check

Why is index 0 of `aaaa` equal to 0 rather than 4?

[The drill](../../../lessons/the-drill.md)
