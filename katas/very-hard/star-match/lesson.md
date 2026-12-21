# Lesson: Star match

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A boolean table records whether each prefix of the text matches each prefix of the pattern. A star has two legal moves: match nothing, or match one character and keep the star.

## Why it matters

Gluing the star to the previous character, as pattern match does, rejects patterns this kata accepts. Treating `*` as a free run is the wildcard used in shells and in simple glob rules.

## How it is used

A route filter, a filename glob, and a log query that allows `?` for one character and `*` for a gap all ask this question.

## On this kata

On `"adceb"` against `"*a*b"`, the first star may eat nothing, `a` takes the first letter, the second star eats `dce`, and `b` takes the last letter. On `"acdcb"` against `"a*c?b"`, `a` takes the first letter and `b` must take the last, but `cdc` cannot be split into a run, one `c`, and one `?`. On `""` against `"*"`, the star matches an empty run, so the cell is true.

## Check

Why does a column of stars stay true across the empty-text row, while a column that contains `?` does not?

[The drill](../../../lessons/the-drill.md)
