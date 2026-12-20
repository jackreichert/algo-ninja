# Lesson: First unique

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The first unique character is the earliest character that occurs exactly once in the whole string.

Earliest means the smallest index. A character that looks new at the front can still lose if it appears again later. Matching is case-sensitive. A space is a character. An empty string has no such character, and neither does a string in which every character repeats.

## Why it matters

For each position, a fresh scan of the rest of the string asks whether that character repeats. A hundred thousand characters make those scans quadratic.

Returning the first character you have not seen yet is also wrong. In "abacab" the first character is a, and a occurs again. Both a and b repeat. The character c occurs once. Its uniqueness is a fact about the whole string, so the counts have to be finished before the earliest index is chosen.

## How it is used

A protocol header names the first marker that the rest of the header does not repeat. A log line highlights the first error code that occurs once in the day's record. A text tool finds the first character that is not part of the repeated boilerplate around it.

## On this kata

Walk the string once and count each character in a table. Walk it a second time, from the left, and return the first character whose count is 1. If that walk finishes with no such character, return nothing.

When the first walk ends, the table holds the count of every character in the whole string. The second walk has already passed every earlier character, so the first count of 1 is the earliest unique character.

In "abacab" the counts are a three times, b twice, and c once. The second walk returns c. In "aabb" every count is 2, so the result is nothing. The empty string leaves the table empty. In "Aa" the two characters differ, each has count 1, and A comes first, so A wins.

The two walks are linear in the length. The table stores one entry per distinct character, which is the allowed memory. A table that keeps first-seen order can be scanned once for a count of 1 and makes the same choice.

## Check

In "abacab", the counts say that a and b both repeat. Which character does the second walk return?

[The drill](../../../lessons/the-drill.md)
