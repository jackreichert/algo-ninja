# Lesson: Drop key

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Delete by rebuilding the path. Zero or one child collapses. Two children keep the left subtree and replace the value with the next larger key, then remove that key from the right.

## Why it matters

Removing a node with two children leaves two subtrees that both need a parent. The next key in order already sits at the left edge of the right subtree, so it can take the place without breaking order.

## How it is used

Removing a reservation from an ordered index, deleting a score from a ranking tree, and any strict search tree that must stay ordered use this rule.

## On this kata

The node 3 has left 2 and right 4. The successor is 4. The new node is value 4, left child 2, and the right subtree after deleting 4, which is empty. The root 5 and the right side 6 stay.

## Check

Why does deleting 3 leave 2 under 4, rather than under 5?

[The drill](../../../lessons/the-drill.md)
