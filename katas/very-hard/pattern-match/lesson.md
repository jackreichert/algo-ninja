# Lesson: Pattern match

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Whole-text matching with a star keeps a table of prefixes. A star cell is true when the unit is used zero times, or when it is used one more time on a character the unit accepts.

## Why it matters

Reading `*` as 'anything' makes `a*` look like it could match `ab`. It cannot. The star only repeats `a`. `.*` is the pattern that matches any text.

## How it is used

A tiny regular language, a filter of filenames with a single-character dot and a repeat, and a validator that must consume an entire token all have this shape.

## On this kata

On `aab` and `c*a*b`, the `c*` matches the empty prefix, the `a*` matches `aa`, and `b` matches the last character. On `aa` and `a`, the single `a` consumes one character and the second `a` is left over, so the whole text is not matched.

## Check

Why is `pattern_match('', 'a*')` true when the text has no `a` for the star to repeat?

[The drill](../../../lessons/the-drill.md)
