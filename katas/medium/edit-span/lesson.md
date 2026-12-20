# Lesson: Edit span

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The edit span is the fewest edits that turn one label into the other. One edit inserts a code point, deletes a code point, or replaces a code point, and each costs 1. Matching is case-sensitive. Swapping two adjacent characters costs two edits. Identical labels cost 0. If one label is empty, the cost is the length of the other.

This number is the Levenshtein distance.

## Why it matters

Counting positions that differ, after lining both labels up at the first character, fails when the lengths differ. The labels abc and ac become equal by deleting b. Hamming distance assumes equal lengths and has no insertion or deletion, so it is a different number.

Every sequence of edits branches three ways. Labels can be 500 code points, and the contract asks for time proportional to the product of the lengths. The distance between two prefixes depends only on shorter prefixes.

## How it is used

A spell checker scores a typed word against a dictionary word by these three edits. The closest word has the smallest span. Capital and small letters are different code points.

A line diff uses the same distance. A swap of two adjacent letters costs 2, so a transposition is not a single cheap change.

A transcript is scored against a known text by the same edits. An empty hypothesis costs the length of the known text.

## On this kata

Let D(i, j) be the edit span from the first i code points of the left label to the first j of the right. Then D(0, j) is j and D(i, 0) is i.

When the last code points of those prefixes match, D(i, j) equals D(i - 1, j - 1). When they differ, the last step is one edit: 1 plus D(i - 1, j) for a deletion, 1 plus D(i, j - 1) for an insertion, or 1 plus D(i - 1, j - 1) for a replacement. The cell keeps the minimum.

Fill increasing i and, inside that, increasing j, so the three neighbors exist. The answer is the corner cell. That cell is the minimum cost between the prefixes.

Turning kit into sit costs 1, the replacement of k by s. Turning abc into ac costs 1, the deletion of b. Turning an empty label into ab costs 2. Turning ab into ab costs 0. Turning ab into ba costs 2, whether by two replacements or by a deletion and an insertion. Neither route has length 1.

The table is O(m n) time. The number alone needs only the previous row, which is O(min(m, n)) memory. A list of the edits would need the choices saved, and this kata returns only the number.

## Check

Turning abc into ac costs 1. Which single edit achieves that cost?

[The drill](../../../lessons/the-drill.md)
