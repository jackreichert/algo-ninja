# Lesson: One edit

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Two pointers walk the strings together. One boolean remembers whether the single edit has already been used. The length gap tells you whether that edit replaces or skips.

## Why it matters

A full distance table answers every number of edits. One flag is enough when a second edit is already a no.

## How it is used

A spell checker that offers a word only when it is one key away, a username rule that allows one typo, and a diff that asks whether two lines are neighbors all stop at distance 1.

## On this kata

On `pale` and `bake`, the first characters differ, so the replace is spent. The next pair is `a` and `a`, then `l` and `k` differ again, and the answer is false. On `pale` and `ple`, the shorter string is `ple`. The `a` in `pale` is the skipped character, and the rest matches.

## Check

Why is `one_edit('ab', 'ba')` false when each string is only one replacement away from a common middle?

[The drill](../../../lessons/the-drill.md)
