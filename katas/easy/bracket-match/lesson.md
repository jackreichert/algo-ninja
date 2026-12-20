# Lesson: Bracket match

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Brackets match when every opener pairs with a closer of the same kind and the pairs nest. The kinds are parentheses, square brackets, and braces: (), [], and {}. Nesting means an inner pair closes before the outer pair does. Pairs may also sit side by side. Pairs that cross do not match. In `([)]` the round pair tries to close while the square pair inside it is still open.

The empty string leaves nothing open and nothing mismatched, so it matches. Any other character, including a space, fails. An opener with no closer fails. A closer with no opener fails. A closer of the wrong kind fails.

## Why it matters

A single count of openers minus closers accepts `([)]`. The counts can finish even while the kinds cross. Three counts, one per kind, still accept a cross. The counts do not remember which opener is waiting.

The fact that matters is the sequence of openers still open, in the order they appeared. The opener that appeared last is the opener that must close next. That sequence is a stack. The top is the latest opener. A closer either matches the top and removes it, or the string fails. An opener is pushed. At the end, an empty stack means every opener was closed.

A scan that remembers only the most recent opener loses the opener beneath it. Nested pairs need the whole chain. The stack's length is at most the length of the string. The assignment allows extra memory that grows with the length, and it asks for one pass.

## How it is used

A compiler checks that parentheses, brackets, and braces in a source file nest. The scan is this stack. A mismatch is a syntax error at that character.

A markup checker can treat a start tag as an opener and an end tag as a closer. The latest start tag is the one the next end tag must name. This kata limits itself to the three bracket pairs and rejects every other character.

An expression checker uses the same nesting test before evaluation. `([]){}` is a legal grouping. `([)]` is not.

## On this kata

The invariant is the stack of openers not yet closed, for the prefix read so far. That prefix has no mismatch. The step reads the next character. An opener is pushed. A closer fails when the stack is empty or when the top is a different kind. A matching closer pops the top. Any other character fails. After the last character, an empty stack means the string matches.

`([]){}` pushes and pops until the stack is empty, so the result is true. `([)]` fails when `)` arrives while `[` is on top. `(` fails because an opener is still on the stack at the end. The empty string never pushes, so the result is true. The string `"a"` fails on the letter.

Each character is handled once. The stack holds at most one entry per character.

## Check

Why does `([)]` fail even though `(` and `[` each have a closer of their own kind somewhere in the string?

[The drill](../../../lessons/the-drill.md)
