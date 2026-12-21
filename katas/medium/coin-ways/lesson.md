# Lesson: Coin ways

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A one-dimensional row stores how many combinations make each amount. Processing one coin completely, from small amounts to large, lets that coin be reused without counting order.

## Why it matters

Looping the coins inside each amount counts permutations. The coin has to stay on the outside so the order of picks is not a new way.

## How it is used

A cashier counting distinct ways to make change, a stamp machine, and a game shop that sells packs of fixed sizes all want combinations rather than the order of the packs.

## On this kata

On coins `[1, 2, 5]` and amount 5, the 1 first fills every amount with one way. The 2 then adds a way at 2, 3, 4, and 5. The 5 adds one more way at 5. The row ends at 4. Amount 0 was 1 before any coin was used.

## Check

Why is `coin_ways([1, 2], 3)` equal to 2 and not 3?

[The drill](../../../lessons/the-drill.md)
