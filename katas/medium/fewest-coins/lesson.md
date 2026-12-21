# Lesson: Fewest coins

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The fewest coins for an amount is the smallest number of coins that add up to that amount exactly. Each denomination may be used any number of times. A repeated denomination adds no new option. If no combination works, there is no answer. Zero needs zero coins, even with an empty denomination list. A negative amount is an error, and so is a denomination below 1, even when the amount is zero.

## Why it matters

Taking the largest coin that fits is not safe. Toward 10 with coins 1, 5, and 6, a 6 leaves 4, which takes four 1s, five coins in all. Two 5s make 10. The greedy start is legal and costs more.

Every tuple of counts is exponential in the amount. The amount can be 10,000, with up to 100 denominations. The contract asks for time proportional to the amount times the number of denominations. The best way to make x reuses the best way to make x minus one coin.

## How it is used

A cash drawer makes exact change from an unlimited stock of each coin it carries.

A postage meter fills an exact fee with the fewest stamps, repeating a denomination when that helps. A fee that cannot be made is a failure.

A packer fills a capacity with the fewest containers when each size may be chosen again. A capacity that cannot be hit exactly is left unfilled.

## On this kata

Validate before solving. For a valid list, zero returns 0. With no denominations, every positive amount is impossible.

Let few(x) be the fewest coins that sum to x. Set few(0) to 0. For x from 1 through the amount, start from impossible and try every denomination c that is at most x. If few(x - c) is possible, then few(x - c) + 1 is a candidate. Keep the smallest candidate.

After x is filled, every total through x holds its minimum or a mark that no combination works. Increasing order makes few(x - c) already final. The same denomination may be chosen at many totals, which is the unlimited supply.

On amount 10 with coins 1, 5, and 6, few(5) is 1 and few(10) is 2. On amount 11 those coins give 2, from 6 + 5. On amount 3 with only a 2, no step lands on a possible smaller total, so the answer is none. Amount 0 returns 0 with coins 2 and with no coins.

Each of the amount + 1 cells inspects every denomination. The time is O(amount times the number of denominations). The table is O(amount) memory.

## Check

Toward an amount of 10 with coins 1, 5, and 6, why does a first coin of 6 cost more than two coins of 5?

[The drill](../../../lessons/the-drill.md)
