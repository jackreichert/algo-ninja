# Lesson: Wild prefix

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A trie stores words on shared prefixes. Search walks one character at a time. A dot fans out to every child for exactly one step.

## Why it matters

Checking every stored word against the pattern repeats shared prefixes. The trie walks each pattern character once, and the dot is the only place that branches.

## How it is used

A wildcard lookup in a dictionary, a filter where one unknown letter is allowed, and a command matcher with single-character holes all use this search.

## On this kata

After `bad` and `dad`, `search(".ad")` takes the dot to `b` or `d`, then `a`, then `d`, and finds a word mark. `search("b.")` reaches the `a` under `b` and stops. That node is not a word end.

## Check

Why is `search("b.")` false after inserting `bad`?

[The drill](../../../lessons/the-drill.md)
