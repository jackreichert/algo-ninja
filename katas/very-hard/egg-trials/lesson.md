# Lesson: Egg trials

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each new trial adds a layer of floors: for each egg count, the new cover is the old cover, plus the cover you would have had with one fewer egg, plus the floor you drop from.

## Why it matters

The worst case is the longer branch of the first drop. Balancing those branches, not the number of floors, is what makes two eggs cover a triangle of floors instead of a power of two.

## How it is used

A probe that destroys an instrument, a search key that can be spent, and a quality test with a limited number of destructive samples all have this worst-case shape.

## On this kata

One egg and two floors need two trials, because the first drop can leave the critical floor still unknown. Two eggs cover 1 floor in one trial, 3 floors in two trials, and 6 floors in three trials, so `(2, 6)` is 3. Three eggs reach 14 floors at four trials and only 7 floors at three trials, so `(3, 14)` is 4.

## Check

With two eggs, why do three trials cover six floors rather than eight?

[The drill](../../../lessons/the-drill.md)
