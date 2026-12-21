# Lesson: Digit ways

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each position is the number of ways to decode the suffix that starts there. A letter consumes one digit or two, and the ways add.

## Why it matters

A leading zero is not a letter and it is not the start of a two-digit letter either, because those start at 10. Treating 0 as a letter invents a decoding.

## How it is used

A message of numeric codes, a license that packs letters into two-digit groups, and a keypad cipher that stops at 26 all ask for this count.

## On this kata

On `226`, the last 6 is one way. The 2 before it can pair as 26 or stand alone in front of 6. The first 2 can stand alone, or pair as 22 in front of the last 6. The three suffixes that cover the whole string are the three ways. On `06`, the 0 starts the string and contributes nothing.

## Check

Why is `digit_ways('10')` equal to 1 and not 0 or 2?

[The drill](../../../lessons/the-drill.md)
