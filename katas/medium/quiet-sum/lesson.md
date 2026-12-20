# Lesson: Quiet sum

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A quiet selection takes scores whose positions differ by at least 2. Positions whose indices differ by 1 are neighbors, and both cannot be chosen. Equal scores at different positions are separate choices. The quiet sum is the largest total. Choosing nothing is allowed, so an empty row sums to 0. A negative score is an error.

## Why it matters

Trying every subset takes time proportional to 2^n, and the row can hold 100,000 scores. A pass that keeps the larger of each adjacent pair also fails. On 2, 7, 9, 3, 1 it can keep 7 and 3, totaling 10. The positions of 2, 9, and 1 are pairwise nonadjacent and total 12.

The best total so far is not enough. Taking the current score forbids its neighbor, so the decision needs the best sum of the prefix that stops two places back, and the best sum of the prefix that stops one place back.

## How it is used

A street of billboards pays a fee at each site and forbids adjacent sites. The quiet sum is the best legal set of sites.

A scheduler lines up tasks that cannot share a machine with the task beside them. The score is the value of running the task.

A seating chart awards prizes and refuses to award both seats of any neighboring pair. A nonnegative prize is skipped only because a neighbor pays more.

## On this kata

Return 0 for an empty row. One score selects itself. Two scores contribute the larger one. On 1, 2 the answer is 2.

Let best(i) be the quiet sum of the prefix ending at index i. Skip i, and the total is best(i - 1). Take i, and the total is that score plus best(i - 2). The answer at i is the larger of the two. The best sum of no scores is 0. The best sum of the first score is that score.

After index i, best(i) is the maximum quiet sum of that prefix. Only the previous two answers are needed, so two variables replace a table. One pass is O(n) time and O(1) extra memory.

On 2, 7, 9, 3, 1 the first score yields 2 and the prefix through 7 yields 7. At 9, skipping keeps 7, and taking adds 9 to 2, which is 11. At 3, skipping keeps 11, and taking adds 3 to 7, which is 10. At 1, skipping keeps 11, and taking adds 1 to the best sum two places back, which is also 11, for a total of 12. The answer is 12. Taking both 7 and 9 would join neighbors.

## Check

At the score 9 in the row 2, 7, 9, 3, 1, what are the skip total and the take total, and which do you keep?

[The drill](../../../lessons/the-drill.md)
