# Lesson: Ferry load

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The ferry load is the smallest weight limit that carries every package in at most a fixed number of crossings.

Each crossing carries a contiguous run of packages still waiting, starting at the first package that has not shipped. Packages stay in order and cannot be split. A crossing may be filled exactly to the limit. An empty weight list, a weight below 1, or a day count outside 1 through the number of packages is an error. The weight list stays unchanged.

## Why it matters

The limit is at least the heaviest package, because that package needs a crossing. It is at most the sum of the weights, because one crossing can carry everything and at least one day is allowed. Trying every integer between those ends repeats a packing once per candidate. Weights reach a million, and the contract says not to try every capacity one by one.

If a limit works, every larger limit works. If a limit fails, every smaller limit fails. A yes-or-no question with that shape can be halved.

## How it is used

A print shop splits a book across a fixed number of days and wants the smallest daily page cap, with chapters kept in order. A sender splits a packet sequence into a fixed number of bursts and wants the smallest burst. A warehouse loads ordered crates onto a fixed number of trucks under the same minimum cap.

## On this kata

Set the low end to the heaviest weight and the high end to the sum. While the low end is below the high end, test the midpoint. If that capacity finishes in the allowed days, move the high end down to the midpoint. If it does not, move the low end to the integer just above the midpoint. When the ends meet, that capacity is the smallest that works.

The test walks the packages in order. Fill the current day until the next package would exceed the candidate, then open another day. The candidate is at least the heaviest package, so a package fits on an empty day. The candidate works when the number of days is within the allowance.

Every capacity below the low end is infeasible, and the high end is feasible. Each test cuts the numeric range about in half.

For [1, 2, 3, 4, 5] and 3 days, capacity 6 packs [1, 2, 3], then [4], then [5]. Capacity 5 needs four days, so it is too small. The search returns 6. One day forces the total, 15. Five days allow one package each, so the limit is the heaviest package, 5.

For [3, 2, 2, 4, 1, 4] and 3 days, capacity 6 packs [3, 2], then [2, 4], then [1, 4]. The answer is 6.

Each test is linear in the number of packages. The number of tests is logarithmic in the sum.

## Check

For weights 1, 2, 3, 4, and 5, capacity 5 needs four days. What is the smallest capacity that finishes in three days?

[The drill](../../../lessons/the-drill.md)
