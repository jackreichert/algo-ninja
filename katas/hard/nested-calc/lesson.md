# Lesson: Nested calc

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Parentheses are a nested expression with the same two operators. The value of a group is a number, and the sign waiting outside the group multiplies that number.

## Why it matters

A minus in front of a group flips every term inside only if you flip the group's finished value. Flipping the next raw digit, and not the group, evaluates a different line.

## How it is used

A configuration language with sums and grouped discounts, a ledger line with parentheses, and a form field that allows `+` and `-` but not `*` all parse this way.

## On this kata

`(1+(4+5+2)-3)+(6+8)` adds the inner 11, subtracts 3, and adds 14, which is 23. `1-(2-3)` finishes the inner group as `-1` and subtracts that, which is 2. `-(2+3)` subtracts 5 from nothing and is `-5`. `2-1+1` stays left to right and is 2, not 0.

## Check

Why is `1-(2-3)` equal to 2 rather than `-4`?

[The drill](../../../lessons/the-drill.md)
