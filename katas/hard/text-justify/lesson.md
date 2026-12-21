# Lesson: Text justify

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Pack a maximal row, then place spaces. Middle rows spread extra spaces from the left. The last row, and any row of one word, is left-aligned and padded on the right.

## Why it matters

Even spacing is not enough when the remainder is not divisible by the gaps. The left-first rule makes the line unique. Justifying the last line would stretch a short ending.

## How it is used

A fixed-width column, a printed paragraph, or a terminal banner of exact width uses this packing.

## On this kata

Width 16 packs `This`, `is`, `an` into `"This    is    an"`, then `"example  of text"`, then `"justification.  "`. Width 20 starts with `"Science  is  what we"`, where three gaps share five extra spaces as 2, 2, and 1. It ends with `"do"` plus 18 spaces.

## Check

On `"example  of text"`, why does the first gap have two spaces and the second gap have one?

[The drill](../../../lessons/the-drill.md)
