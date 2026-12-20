# Lesson: Warmer span

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The warmer span of a day is the number of days until a strictly higher temperature.

The log holds one temperature per day. Each day gets one wait. An equal temperature does not end the wait. If no later day is strictly warmer, the wait is 0. An empty log returns an empty list. In the first sample, 75 is followed by 71, 69, 72, and then 76, so the wait at 75 is 4.

## Why it matters

A forward scan from each day becomes quadratic on a long cooling stretch, and the log may hold a hundred thousand days. The contract asks for linear time.

If day A is earlier than day B and already warmer than B, then B cannot be the next warmer day for anyone before A. Those buried days do not need to stay as candidates. A stack of days still waiting can drop them.

## How it is used

A price series asks how many trading days pass before a strictly higher close. A skyline asks how far to the right the next strictly taller bar stands. A sensor log asks for the distance to the next reading that exceeds the current one. Each answer is a distance, with 0 where no later reading qualifies.

## On this kata

Walk from left to right. The stack holds indexes whose warmer day is still unknown. From bottom to top the temperatures strictly decrease, and the indexes increase.

When day i arrives, pop while the top temperature is strictly less than the temperature at i. The wait for each popped day is i minus its index. An equal temperature does not pop. Then push i. Indexes still stacked after the last day keep wait 0.

Every day off the stack already has its wait. Every day on the stack has no warmer reading in the prefix seen so far. The top is the most recent unresolved day, and it is the coldest of them.

Each index is pushed once and popped at most once, so the scan is linear. A warming log holds one index. A cooling log holds every index. Extra memory is proportional to n in that second case.

In [73, 74, 75, 71, 69, 72, 76, 73], the days of 73 and 74 each wait 1. When 72 arrives, the unresolved days are 75, 71, and 69. The reading 72 resolves 69 with wait 1 and 71 with wait 2. It does not resolve 75. The reading 76 resolves 72 with wait 1 and 75 with wait 4. The last two waits stay 0. The result is [1, 1, 4, 2, 1, 1, 0, 0].

[30, 40, 50, 60] gives [1, 1, 1, 0]. [30, 60, 90] gives [1, 1, 0]. An empty log gives [].

## Check

In [73, 74, 75, 71, 69, 72, 76, 73], the reading 72 does not resolve the day of 75. What wait does 75 receive?

[The drill](../../../lessons/the-drill.md)
