# Lesson: Cool down

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The cool-down state machine tracks holding, just sold, and free to buy. A buy reads yesterday's free state. A rest day can follow a sale.

## Why it matters

Unlimited trades with no gap would sell at 3 and buy at 0 in the sample. The gap is one day, and the state has to remember it or the profit is too high.

## How it is used

A market that freezes you for a day after each sale, a rental that needs a day to turn over, and a battery that must idle after discharge all have this gap.

## On this kata

On `[1, 2, 3, 0, 2]` the profitable plan sells the first rise for 1, rests on 3, and buys the 0 to sell at 2 for another 2. Holding from 1 all the way to 3 earns only 2. The answer is 3.

## Check

Why is 4, from selling at 3 and buying at 0, not allowed on `[1, 2, 3, 0, 2]`?

[The drill](../../../lessons/the-drill.md)
