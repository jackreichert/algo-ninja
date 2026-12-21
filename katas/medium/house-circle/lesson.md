# Lesson: House circle

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A circle robs the same way a line does, except the two ends cannot both be chosen. The best circle is the better of the two lines that each omit one end.

## Why it matters

One line recurrence that also looks at the first house has to remember whether the first house was taken. Dropping an end makes that memory unnecessary.

## How it is used

A ring of shops that cannot both be open when they share a wall, a circular schedule of shifts that cannot fill both midnight seats, and houses on a cul-de-sac all have this shape.

## On this kata

On `[2, 3, 2]` the line without the last house is `[2, 3]`, whose best is 3. The line without the first house is `[3, 2]`, whose best is 3. The circle answer is 3, not 4. On `[5, 1, 5]` each line's best is 5, so the two ends are not both taken.

## Check

Why is `house_circle([2, 3, 2])` equal to 3 when the two ends add to 4?

[The drill](../../../lessons/the-drill.md)
