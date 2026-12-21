# Lesson: Ring greater

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Ring greater finds, for each slot on a circular list, the next strictly greater value. The scan wraps once and stops at the starting slot. The answer is the value, or None when nothing greater appears.

## Why it matters

A circular buffer, a round-robin queue, and a daily log that repeats all ask the same question: what is the next larger reading if the end connects to the start. Counting steps without wrapping is a different kata.

## How it is used

Keep a stack of indexes whose values have not yet seen a greater reading. Offer each value twice, once in place and once as the wrap. Pop every stacked index this value beats. Push the index only the first time you visit it.

## On this kata

Every maximum value is None. Equal values do not count. On [5, 4, 3] the two smaller slots wrap to 5, so the result is [None, 5, 5].

## Check

On [5, 4, 3], why is the answer for 4 the value 5 rather than None?

[The drill](../../../lessons/the-drill.md)
