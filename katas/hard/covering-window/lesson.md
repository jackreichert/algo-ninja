# Lesson: Covering window

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A covering window is the shortest contiguous slice of a label that contains every character of a needed string at least as often as that string does.

Order inside the slice does not matter. Extra characters are allowed. The need "aa" requires two copies of a. If several slices share the winning length, return the one that starts earliest. If none covers, return the empty string. An empty need also returns the empty string.

## Why it matters

Testing every pair of endpoints against the needed counts is too slow when both strings can hold a hundred thousand characters. The contract asks for one pass over the label, time proportional to the two lengths added, and memory proportional to the distinct characters in the need.

Neighboring slices differ by one character. A window that grows on the right and shrinks on the left keeps the counts. In "xxayybya" with need "ab", "ayyb" covers the need and "bya" covers it in fewer characters. Stopping at the first cover keeps a slice that is too long.

## How it is used

A headline writer wants the shortest span that still contains every required letter. A log viewer wants the shortest excerpt that includes each required error code, twice when the code is required twice. A genomics scan wants the shortest window that covers a multiset of bases.

## On this kata

Count the need. If it is empty, return the empty string at once, even for the label "abc".

Move a right edge across the label and add each character to the window counts. Track how many distinct required characters meet their quota. When all of them do, the window covers.

Then move the left edge forward while the window still covers. When the next drop would miss a quota, stop. If this slice is strictly shorter than the best saved slice, save it. A tie in length does not replace the saved slice. The right edge only moves forward, so the first time a length appears, its start is the earliest start of that length.

The counts match the open slice. The saved slice is the shortest cover that ends at or before the current right edge.

In "xxayybya" with need "ab", the window first shrinks to "ayyb", length 4, and later shrinks to "bya", length 3. The saved slice becomes "bya". In "abccba" with need "ab", the opening "ab" has length 2. The later "ba" has the same length, so "ab" stays. In "abc" with need "aa", one a never meets a quota of two, so the result is empty. In "aba" with need "aa", the only cover is "aba".

Each edge moves at most once per character of the label.

## Check

Inside "xxayybya", both "ayyb" and "bya" cover the need "ab". Which slice does the scan return?

[The drill](../../../lessons/the-drill.md)
