# Lesson: One trade

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

One trade is the maximum of `later - earlier` over every pair of days in order. The cheapest price to the left of today is the only earlier day worth subtracting.

## Why it matters

The global maximum minus the global minimum is wrong when the minimum comes last. Order is the whole constraint.

## How it is used

A single lot of stock, one concert ticket bought and resold, and a fare that you lock on one day and cash on a later day all allow one buy and one sell.

## On this kata

On `[7, 1, 5, 3, 6, 4]` the low becomes 1 as soon as that day is seen. The later 6 produces `6 - 1`, which is 5, and nothing else beats it. On `[7, 6, 4, 3, 1]` every later price is below the low so far, so the best stays 0.

## Check

Why is the answer for `[7, 6, 4, 3, 1]` equal to 0 and not `7 - 1`?

[The drill](../../../lessons/the-drill.md)
