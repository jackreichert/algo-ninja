# Lesson: Rank key

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Inorder on a search tree yields the keys from smallest to largest. The `k`th node you visit is the rank you were asked for.

## Why it matters

A search toward a target finds a nearby key and never tells you how many keys are smaller. The rank needs the count, which is the left side plus the nodes already passed.

## How it is used

A scoreboard that asks for the `k`th place, a database index that serves an order statistic, and a calendar of unique dates that wants the `k`th day all have this shape.

## On this kata

On the sample, the left subtree of 3 is the node 1 with a right child 2. Inorder visits 1, then 2, then 3, then 4. Rank 1 returns 1. Rank 3 returns 3. The root is not rank 1 just because it is the root.

## Check

Why is rank 3 the value 3, when 3 is the first value stored in the nested list?

[The drill](../../../lessons/the-drill.md)
