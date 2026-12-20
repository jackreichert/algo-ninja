# Lesson: Ordered tree

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A binary search tree is a binary tree whose values obey a strict order at every node. Every value in the left subtree is smaller than the node's value. Every value in the right subtree is larger. The rule applies to every value in the subtree. The child one link away is only the first of those values. A duplicate breaks the order, because the inequalities are strict. An empty tree has no node that could break the rule, so it is ordered.

A bound is a limit inherited from an ancestor. If a node sits in the left subtree of an ancestor, every descendant of that node must stay smaller than the ancestor. If it sits in the right subtree, every descendant must stay larger than the ancestor. A node can carry one lower bound and one upper bound at the same time.

## Why it matters

Checking a child only against its parent accepts a tree the contract rejects. Put 5 at the root, 1 on its left, and 6 on its right, with 4 on the left of 6. Each child sits on the legal side of its parent. The value 4 is still in the right subtree of 5, and 4 is smaller than 5.

An inorder listing of an ordered tree is strictly increasing, so a sort-and-compare also works. The bounds do that job with a constant amount of extra memory, and they name the ancestor a bad value crossed.

## How it is used

A checker for a saved index runs this test before any lookup trusts the tree. A repair can be checked the same way. A sorted decision diagram fails its build when a relocated key crosses an ancestor.

## On this kata

Walk the tree once. Each call receives the open range a value must fall in. The root receives an empty range, with no lower bound and no upper bound. A value outside its range rejects the tree. A value equal to either bound rejects it too, which is how a duplicate fails.

The left child inherits the same lower bound and receives the node's value as a new upper bound. The right child inherits the same upper bound and receives the node's value as a new lower bound. Both children must accept the tree. An empty child accepts immediately.

The first example, rooted at 8, keeps every value inside the bounds from its ancestors, so it is ordered. The second example puts 4 on the right of 5, with 3 and 6 under 4. The value 4 must be larger than 5, and it is not, so the tree is rejected. A single node is ordered. A child equal to its parent is not.

Values may be negative. A missing bound means there is no limit, and zero is an ordinary stored value. Each node is visited once. Time is linear in the number of nodes, and the stack follows the height. The tree stays unchanged.

## Check

In the second example, which bound does the value 4 fail?

[The drill](../../../lessons/the-drill.md)
