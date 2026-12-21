# Lesson: Palindrome cuts

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The minimum cuts for a prefix is 0 when the prefix is a palindrome. Otherwise it is one plus the minimum cuts of a shorter prefix, whenever the slice between them is a palindrome.

## Why it matters

Counting pieces instead of cuts turns `aab` into 2. The contract wants the gaps, and a finished palindrome has no gaps.

## How it is used

Splitting a banner into mirrored panels, breaking a string into palindromic tokens with the fewest separators, and a typesetting pass that wants mirrored chunks all ask for the cut count.

## On this kata

On `aab`, the prefix `aa` is a palindrome and costs 0. The final `b` is a palindrome, so one cut after `aa` finishes the string. On `abab`, `aba` is a palindrome, and one cut leaves the final `b`.

## Check

Why is `palindrome_cuts('aab')` equal to 1 and not 2?

[The drill](../../../lessons/the-drill.md)
