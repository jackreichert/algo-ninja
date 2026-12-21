# Lesson: Fee stretch

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Two running profits are enough. One assumes you hold a share. The other assumes you do not. The fee is paid on the move from holding to cash.

## Why it matters

Trying every pair of days is quadratic, and a fee makes a merge of adjacent trades wrong if you subtract it twice. The two states decide the trade one day at a time.

## How it is used

A price series with a commission on each closed trade, or a toll each time you leave a position, uses this profit.

## On this kata

On `[1, 3, 2, 8, 4, 9]` with fee `2`, the first sale that beats doing nothing is into `8`, leaving cash `5`. Buying again at `4` and selling at `9` leaves cash `8`. On `[1, 3]` with fee `3`, selling nets less than `0`, so cash stays `0`.

## Check

On `[1, 3]` with fee `3`, why is the answer `0` rather than `2` or `-1`?

[The drill](../../../lessons/the-drill.md)
