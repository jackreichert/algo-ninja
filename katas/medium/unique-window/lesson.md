# Lesson: Unique window

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A unique window is a contiguous slice of a log in which no character occurs more than once.

The result is the length of the longest such slice, in Unicode code points. Case matters, and a space counts. An empty log has length 0. A slice that skips a character is not a window, even when the characters it picks are distinct.

## Why it matters

Checking every start and end, and scanning each slice for a repeat, is quadratic or worse. The log may hold a hundred thousand characters. Neighboring slices share almost all of their characters, so rebuilding each slice wastes the work you just did.

In "pwwkew" the letters of "pwke" are all different. They are not contiguous. The second w sits between p and k. The slice "wke" has length 3, which is what the contract reports.

## How it is used

A telemetry log asks for the longest stretch of distinct event types. A lexer asks for the longest buffered run whose characters do not repeat. A planner sizes a buffer that may hold each character once and wants the longest burst the stream actually produces.

## On this kata

The window is a closed slice from a left index to a right index. A table stores the latest index of each character still inside the window. Advance the right index one character at a time. If that character already occurs in the window, move the left index to the position just after its previous index. The slice is unique again. Its length is the difference of the indexes, plus one. Remember the largest length.

The open slice contains each character at most once, and every unique window that ended earlier has been measured. The left index only moves forward, so each character enters once and is passed at most once. The scan is one pass. The table holds one entry per distinct character.

In "abcabcbb" the slice "abc" has length 3, and each later repeat pushes the left index forward. The best length stays 3. In "bbbb" every slice has length 1. In "pwwkew" the second w pulls the left index onto that w, and the later slices "wke" and "kew" each have length 3. In "abba" both "ab" and "ba" have length 2. An empty log has length 0.

## Check

In "pwwkew", the characters p, w, k, and e are all different if the repeated w is skipped. What length does the scan report?

[The drill](../../../lessons/the-drill.md)
