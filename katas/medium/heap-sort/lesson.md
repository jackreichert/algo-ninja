# Lesson: Heap sort

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

Heap sort orders a list by building a max-heap and then emptying it. A heap is a complete binary tree: every level is full except possibly the last, which is packed from the left. In a max-heap each parent is greater than or equal to its children, so the largest value sits at the root.

The working array is the tree. The node at index i has its left child at 2i + 1 and its right child at 2i + 2. The parent of a node sits at (i - 1) // 2.

## Why it matters

Selection sort finds the next maximum by scanning every remaining value, so the whole sort is quadratic. After a max-heap gives up its root, one repair walks a single path toward the leaves. A complete tree on n nodes has height about log n, so the path is short. The heap and the finished suffix share one array. Beside that copy, the sort needs only a few index variables.

## How it is used

A memory-tight controller sorts a log in the same buffer that collected it. There is no room for a second copy of every record.

A database sorts a run of keys when it needs a worst-case bound of n log n comparisons and cannot afford a merge buffer of the same length.

A scheduler that already keeps tasks in a heap emits them from highest priority to lowest by this same repeated repair.

## On this kata

Sort a copy, so the caller's list stays as it arrived, even when it is empty or already ordered.

Sift a node down while it is smaller than a child. Swap it with the larger child. Stop at a leaf, or when the node is greater than or equal to both children. After the sift, every parent in that subtree is at least as large as its children.

Build from the bottom. The last parent is at index n // 2 - 1. Sift it, then each parent to its left, back to index 0. A node of height h costs O(h), and about n / 2^h nodes have that height, so the build is linear in n. Inserting values one by one would cost n log n.

Then extract. Swap the root with the last unsorted index. Shrink the heap by one and sift the new root down. Repeat until the heap is empty. Each sift is O(log n), and there are n of them, so extraction is O(n log n). The whole sort is O(n log n) time and O(1) extra memory on the working copy.

The list 5, 1, 4, 2, 3 becomes 1, 2, 3, 4, 5. The list 3, 1, 2 becomes 1, 2, 3. The list 2, -1, 2 becomes -1, 2, 2. Both copies of 2 remain. The sort moves values. It does not drop a duplicate.

## Check

Why is the bottom-up build linear in n, while the later extractions cost n log n?

[The drill](../../../lessons/the-drill.md)
