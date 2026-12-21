# Lesson: Shape rebuild

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Preorder names the next root. Inorder says how many values belong to that root's left subtree. The same rule rebuilds both sides.

## Why it matters

One walk without null markers cannot tell where the left subtree ends. The second walk draws that boundary.

## How it is used

Restoring a tree from a traversal log, rebuilding an expression from two visits, and any unique-valued tree stored as two lists use this split.

## On this kata

Root 3 sits at inorder index 1, so one value, 9, is the left subtree. The next preorder value builds `[9, None, None]`. The remaining preorder `20, 15, 7` matches inorder `15, 20, 7`, so 20's left is 15 and 20's right is 7.

## Check

Why is 15 the left child of 20 rather than the right child of 9?

[The drill](../../../lessons/the-drill.md)
