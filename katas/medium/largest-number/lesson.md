# Lesson: Largest number

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The largest concatenation is a sort of the decimal strings. One string belongs before another when writing it first produces the larger pair.

## Why it matters

The longer integer is not always the one to place first. `3` and `30` are the counterexample, and ordinary numeric sort gets them backward.

## How it is used

A scoreboard of tiles, a largest reading of labeled blocks, or any join of decimal pieces uses this order.

## On this kata

`"2" + "10"` is `"210"`, and `"10" + "2"` is `"102"`, so `2` comes first. For `[3, 30, 34, 5, 9]`, `9` beats every neighbor, `5` beats `34` and `3`, and `"34" + "3"` beats `"3" + "34"`. The join is `"9534330"`. `[0, 0]` would join as `"00"`, and the leading-zero rule returns `"0"`.

## Check

Why does `largest_number([0, 0])` return `"0"` rather than `"00"`?

[The drill](../../../lessons/the-drill.md)
