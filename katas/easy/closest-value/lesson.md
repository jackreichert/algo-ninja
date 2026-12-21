# Lesson: Closest value

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A binary search tree stores distinct integers with an ordering rule at every node. Values in the left subtree are smaller than the node. Values in the right subtree are larger. The closest value to a target is the stored integer whose absolute difference from the target is smallest. Absolute difference ignores sign. The difference between 12 and 10 is 2, and the difference between 12 and 15 is 3.

If two stored values sit at the same difference, the smaller value wins. An empty tree has no stored value.

## Why it matters

A scan of every node finds the closest value and ignores the ordering. One side of the current node can be set aside.

If the target is smaller than the node, every value in the right subtree is larger than the node, so each is even farther from the target. If the target is larger than the node, every value in the left subtree is smaller than the node and farther away as well. The walk follows one child and leaves the other unread. A sorted array discards the same way by cutting a range in half. The tree stores that cut in its links.

## How it is used

A thermostat that can hit only a fixed set of setpoints picks the setpoint nearest the requested temperature. A price ladder stored in order picks the quote nearest a bid. A map from timestamps to events uses the same search when the query time may fall between two stored times, and the caller wants the nearer one, with the earlier time winning a tie.

## On this kata

Keep the best value seen and its difference. Start at the root. At each node, compute the absolute difference from the target. Replace the best when the new difference is smaller. Replace it also when the differences are equal and the node's value is smaller. If the node's value equals the target, the difference is zero and the search can stop. No other integer is closer.

Otherwise step left when the target is smaller than the node, and step right when the target is larger. The discarded side is strictly farther than the current node, so a tie cannot hide there. The ties you must judge all lie on this one path.

On the prompt's tree the root is 10, with 4 and 15 under it, 2 and 6 under 4, and 22 under 15. Target 12 is 2 away from 10 and 3 away from 15, so the result is 10. Target 7 walks through 10 and 4 and finishes at 6, which is 1 away. Target 16 finishes at 15. An empty tree returns nothing.

In a separate tree that holds only 10 and 14, both values are 2 away from 12. The smaller value, 10, wins.

The walk inspects one path, so the time follows the height. A balanced tree keeps that logarithmic. A chain makes it linear. The tree may hold up to 10,000 nodes.

## Check

On the prompt's tree with target 12, why can the walk ignore the subtree rooted at 4?

[The drill](../../../lessons/the-drill.md)
