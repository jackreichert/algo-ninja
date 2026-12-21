# Lesson: Word ladder

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Words are nodes. An edge joins words that differ by one letter. Breadth-first search from `begin` reaches `end` in the fewest edges, and the answer counts the nodes, not the edges.

## Why it matters

The first time breadth-first search reaches a word, no shorter chain exists. A later visit is a longer walk to a word you already measured.

## How it is used

A spelling game, a password that must change one character at a time through an allow-list, and a puzzle lock with a dictionary of legal states all want this length.

## On this kata

`hit` reaches `cog` as `hit hot dot dog cog`, five words. Without `cog` in the list, the search never has a legal last step, so the answer is 0. `"a"` to `"c"` differs by one letter and `"c"` is allowed, so the chain is two words long.

## Check

Why does removing only the final word turn a chain of length 5 into 0, rather than 4?

[The drill](../../../lessons/the-drill.md)
