# Lesson: Even pack

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

An even pack splits the weights into two groups with equal sums. Each position joins exactly one group. Equal weights at different positions are different items. The groups may differ in size, and a group may be empty. The empty input has two sums of zero, so it packs evenly. A negative weight is an error.

If the total is odd, no split exists. If it is even, one group must sum to half the total. The other group then holds the same sum.

## Why it matters

Assigning each item left or right tries 2^n splits, and the list can hold 200 weights. Piling each item onto the lighter group fails on 1, 5, and 6, which split as 1 + 5 against 6. Pairing the two heaviest first never finds that split.

The groups themselves are unnecessary. The question is whether any subset sums to half the total, using each item at most once.

## How it is used

A dock splits a shipment onto two trucks and wants equal loads. Two crates of equal weight are still two crates.

Two workers divide jobs and want the same total time. The counts of jobs may differ. Only the times must match.

An even pack is a subset-sum question whose target is half the total, after an odd total has been rejected.

## On this kata

Sum the weights. An odd sum returns false. A zero sum returns true. Otherwise the target is half the sum.

Mark every sum from 0 through the target. Only 0 starts marked. For each weight w, walk s from the target down to w. When s - w is marked, mark s. The downward walk is the single-use rule: s - w still describes the items seen before w. An upward walk would add the same w twice in one pass.

After each item, a marked sum s is one that some subset of the items so far can make, using each item once. If the target is marked, the other items sum to the same target.

On 1, 2, 3 the total is 6 and the target is 3, reached by 1 + 2 against 3. On 1, 2, 5 the total is 8 and the target is 4. The weight 5 is already past 4, and 1 + 2 is 3, so 4 stays unmarked. On 1, 5, 6 the total is 12 and the target 6 is 1 + 5 against 6. The empty list is true.

Each weight scans at most target + 1 sums. Each weight is at most 100 and there are at most 200 of them, so the time follows the count times the total sum. The marks occupy memory proportional to the target.

## Check

The weights 1, 2, and 5 sum to 8. Why does a target of 4 still fail?

[The drill](../../../lessons/the-drill.md)
