# Lesson: Dungeon path

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Each cell stores how much health you must hold before entering it. The exit demands enough to finish at 1. Every earlier cell demands enough to enter the cheaper legal neighbor.

## Why it matters

Forward health depends on the path you already took, so the same cell is reached with many different balances. The requirement looking backward depends only on the cells still ahead.

## How it is used

A fuel plan that must stay above a reserve, a budget that cannot go nonpositive, and a hit-point route through a scored map all ask for the minimum legal start.

## On this kata

On `[[0]]` the exit adds 0 and must finish at 1, so the start is 1. On `[[-3]]` you need 4, because `4 + (-3) = 1`. On the three-by-three dungeon the backward requirements meet at the entrance with 7.

## Check

Why is the answer for a single cell of `0` equal to 1 and not 0?

[The drill](../../../lessons/the-drill.md)
