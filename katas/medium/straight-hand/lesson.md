# Lesson: Straight hand

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each group that uses the smallest leftover card must start there. Spending those cards on the following consecutive values is the only legal way to clear them.

## Why it matters

A larger start would leave the smallest card with no legal group. Doing the forced start first never blocks a later group that could have existed.

## How it is used

A card game that deals straights, a scheduler that packs tasks into consecutive slots, and a inventory run of consecutive serial numbers all ask this yes or no.

## On this kata

The sample clears `1` twice by also clearing `2` and `3`, then clears the remaining `2` with `3` and `4`, then clears `6 7 8`. Five cards against width 4 fail before the values matter. Two of each of `1, 2, 3` against width 2 spends both 2s on the 1s, and the 3s are stranded.

## Check

Why does width 2 fail on two each of 1, 2, and 3, while width 3 succeeds?

[The drill](../../../lessons/the-drill.md)
