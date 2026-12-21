# Lesson: Digit words

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A path picks one letter per digit. The branch factor is the size of that digit's menu, three or four. The leaves are the words.

## Why it matters

The menus are tiny. Building the product directly is the whole search, and letter order makes a final sort unnecessary.

## How it is used

Old phone words, vanity numbers, and any product of small alphabets laid out in digit order use this walk.

## On this kata

`2` offers `a`, `b`, `c`. `3` offers `d`, `e`, `f`. Pair them in that order and the nine words are `ad` through `cf`.

## Check

Why does `7` return four words while `2` would return three?

[The drill](../../../lessons/the-drill.md)
