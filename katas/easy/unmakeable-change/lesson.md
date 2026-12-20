# Lesson: Unmakeable change

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The unmakeable amount is the smallest positive integer that no subset of the coins can add up to.

Each entry is one coin, used at most once. Two equal entries are two coins. Order does not matter. An empty purse cannot make 1, so its answer is 1. A coin worth less than 1 is rejected.

## Why it matters

Trying every subset doubles the work with every coin. At ten thousand coins that search is impossible. A table of reachable sums works when the total value is modest. This contract does not bound the coin values, and it asks for time proportional to n log n.

Sorted coins have a stronger shape. If every amount from 1 through r is already makeable, one new coin either extends that run or leaves a hole at r + 1.

## How it is used

A cash drawer asks for the smallest amount it cannot return with the coins actually in the till. A postage window with one stamp of each listed value asks the same question. A game that builds scores from a bag of tokens asks which score is the first the bag cannot hit.

## On this kata

Sort the coins into nondecreasing order. The running value is the smallest positive amount you still cannot make. It starts at 1.

Take the coins from smallest to largest. If the next coin is greater than the running value, return that value. Every later coin is at least as large, so none of them can fill this hole. If the coin is at most the running value, add the coin to the running value.

That addition is safe. Suppose every amount from 1 through r is makeable, and the next coin c is at most r + 1. Amounts below c were already makeable. Amounts from c through r + c equal c plus an amount from 0 through r. The next hole candidate is the old running value plus c. If the coins run out, the running value is the answer.

Walk [1, 2, 5]. The coin 1 moves the running value to 2. The coin 2 moves it to 4. The coin 5 is greater than 4, so the answer is 4. You can make 1, 2, and 3. The coins 1 and 2 add to 3, and 5 alone overshoots 4.

Each coin of [1, 1, 1, 1] extends the run by 1, so the answer is 5. The coin [2] is already greater than 1, so the answer is 1. An empty list returns 1.

Sorting sets the time. The scan looks at each coin once.

## Check

The coins 1 and 2 have moved the running value to 4. The next coin is 5. What does the scan return?

[The drill](../../../lessons/the-drill.md)
