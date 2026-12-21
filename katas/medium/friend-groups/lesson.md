# Lesson: Friend groups

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each person points at a parent. The root is the group's name. A bond links two roots. The answer is how many roots remain.

## Why it matters

Searching the whole graph from every person also counts components. Joining sets answers the same question with a simple parent array.

## How it is used

Counting friend circles, network segments, and unlinked accounts all start from isolated people and join the bonds.

## On this kata

People `0` through `4` start as five roots. Join `0` with `1`, then `1` with `2`. Those three share a root. Join `3` with `4`. Two roots remain.

## Check

Why do four people and no bonds return 4 rather than 0?

[The drill](../../../lessons/the-drill.md)
