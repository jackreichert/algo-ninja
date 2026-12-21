# Lesson: Subsequence

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A subsequence is what remains when you delete zero or more elements and keep the rest in their original order. The kept elements need not sit next to each other.

The list `values` contains `sequence` when every element of `sequence` can be matched to a distinct position in `values`, and those positions increase from left to right. An empty sequence matches any list, including an empty list. A nonempty sequence does not match an empty list, because no position can supply the first element.

Order belongs to the definition. Inside `[5, 1, 22, 25, 6, -1, 8, 10]`, the sequence `[1, 6, -1, 10]` has matches that move forward. The sequence `[1, 6, 10, -1]` does not. The only `-1` stands before `10`, so nothing after `10` can supply the `-1`.

## Why it matters

Trying every combination of positions costs time that grows much faster than the lengths. Either list may hold a hundred thousand elements. The assignment asks for one pass and a fixed amount of extra memory.

Order makes one forward scan enough. A cursor counts how many leading elements of `sequence` already have matches. Walk `values` from the left. When the current value equals the element the cursor is waiting for, advance the cursor. That value is used once. The next match has to sit further right, so there is no reason to look backward.

Sorting either list would throw away the order the definition requires. A table of every position of every value spends extra memory and still has to enforce increasing positions. The cursor is one integer.

## How it is used

A history tool asks whether a short list of events still appears, in that order, inside a longer log. Extra events may sit between them. A required event that appears only too early does not serve a later step.

A packet capture asks whether a handshake of message types shows up in order among unrelated packets. A playlist check asks the same question of required track ids inside a longer queue. Extra items may sit between the required ones.

## On this kata

The invariant is the cursor. It is the length of the matched prefix of `sequence`. The matches used distinct, increasing positions. The step reads the next value. If the cursor still points inside `sequence` and the value equals that element, the cursor advances. Otherwise the value is skipped.

The scan succeeds when the cursor reaches the end of `sequence`. It fails when `values` ends first.

On `[5, 1, 22, 25, 6, -1, 8, 10]` against `[1, 6, -1, 10]`, the cursor advances at 1, then 6, then -1, then 10. The result is true. Against `[1, 6, 10, -1]`, the cursor advances at 1, 6, and 10, and no later -1 exists. The result is false. The sequence `[]` matches `[1, 2, 3]`. The sequence `[1]` does not match `[]`.

Each element of `values` is read once. The extra memory is the cursor.

## Check

Why does `[1, 6, 10, -1]` fail inside `[5, 1, 22, 25, 6, -1, 8, 10]` even though every needed value occurs in the list?

[The drill](../../../lessons/the-drill.md)
