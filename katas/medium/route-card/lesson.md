# Lesson: Route card

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A route card is a deterministic finite machine. The lanes are the states. Each mark is one input symbol, a single Unicode code point. A move names the lane you are in, the mark you read, and the lane you enter. You begin in the start lane. You read the marks from left to right. The card accepts the string when the lane after the last mark is one of the accepting lanes.

From one lane, one mark leads to at most one next lane. Two identical rows are one move. Two rows that share a lane and a mark and disagree on the next lane make the card unusable. That check happens before any mark is read. A bad row raises even if the string would never use it.

An empty string performs no moves. The result is whether the start lane is accepting. An empty accept list accepts nothing. A missing move rejects the string.

## Why it matters

Trying every move at every mark repeats a scan of the card. A card may hold a few thousand moves, and a string a few hundred thousand marks. The assignment asks for one pass over the moves, then one pass over the marks.

The first pass records one next lane for each lane and mark, and raises on a contradiction or a malformed row. The second pass looks up each code point. Keeping the first row and ignoring a later contradiction would accept a card the contract calls unusable. The check comes first.

## How it is used

A lexer is this machine. Lanes are scanner states. Marks are characters. Accepting lanes end tokens.

A ticket gate stores lanes such as locked and open. A mark is a tap or a timeout. The card accepts a trace that finishes in an allowed lane. Disagreeing rows are a broken specification, refused before any input is read.

## On this kata

The invariant of the check is that every lane and mark seen so far has one next lane. The step records that next lane, or raises when a later row names a different one. A repeated row that names the same next lane changes nothing.

The invariant of the walk is the lane reached by the marks so far. The step looks up the current lane and the next code point. After the last mark, the result is whether that lane is accepting.

Moves `("in", "a", "mid")` and `("mid", "b", "out")` accept `"ab"`: `a` enters `mid`, and `b` enters `out`. The string `"a"` stops in `mid` and returns false. Empty moves return true for accept `["in"]` and false for `["out"]`. A move only for `"a"` rejects `"b"`. Two copies of `("in", "a", "out")` still accept `"a"`. The mark `"😀"` is one code point. Rows `("in", "a", "out")` and `("in", "a", "mid")` raise before `"a"` is read.

One pass builds the table. One pass walks the marks. In JavaScript a move is three strings, and a bad card throws.

## Check

Why do the rows `("in", "a", "out")` and `("in", "a", "mid")` raise instead of letting the string `"a"` return false?

[The drill](../../../lessons/the-drill.md)
