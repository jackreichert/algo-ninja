# Lesson: Search tree

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A binary search tree is a binary tree of distinct values with one ordering rule at every node. Every value in the left subtree is smaller than the value at the node. Every value in the right subtree is larger. The root is the tree. An empty tree stores nothing.

Inorder lists the left subtree, then the value at the node, then the right subtree. The same rule applies inside every subtree. Under the ordering rule, that listing is the stored values from smallest to largest.

The height is the number of nodes on a longest path from the root to a leaf. A lookup follows one path. The ordering rule makes the other subtree irrelevant, so the work is proportional to the height.

## Why it matters

An unsorted list inserts by appending, then scans the whole list to answer a membership question. The scan looks at values the ordering rule would have set aside.

A sorted array answers membership by cutting the remaining range in half. Inserting into that array shifts every later entry. A search tree inserts along one path from the root, and the nodes off that path stay put. After a deletion the ordering rule still holds at every remaining node.

The ordering rule does not keep the height small. Inserting values that are already sorted can grow one long path, and then a lookup scans that path. This kata allows that shape. Balance is a later constraint. Here the contract is the ordering itself.

## How it is used

A database index stores keys so a query for one key reads a path instead of a full table. A set of account numbers uses the same tree so membership is a search and a full report is an inorder walk. An event list stored this way can report its times from earliest to latest by that walk, without a separate sort.

## On this kata

The tree starts empty. The size is 0, and inorder returns an empty list. Insert adds a value that is absent. Inserting a duplicate changes nothing. Contains is true exactly when the value is present. Delete removes a value that is present. Deleting a missing value changes nothing. After every update, the ordering rule holds at every node that remains.

Insert 5, then 3, then 7, then 2, then 4. Contains 4 is true. Contains 6 is false. Inorder returns [2, 3, 4, 5, 7]. The size is 5. Delete 3. Inorder returns [2, 4, 5, 7]. The size is 4.

Insert walks one path. A value smaller than the node goes left. A larger value goes right. An empty child is where the new node is attached. A value already present stops the walk.

Delete walks the same path. A missing value stops with the tree unchanged. A leaf is unlinked. A node with one child is replaced by that child. A node with two children is replaced by a value that can sit in its place: either the largest value in the left subtree, or the smallest value in the right subtree. That stand-in is then removed from the subtree it came from, where it has at most one child. Either choice keeps the ordering rule. The prompt's interview allows the shape to vary. A test can require the set of values, the size, and the inorder list.

Insert, contains, and delete each take time proportional to the height. Inorder visits each stored value a constant number of times, so it takes time proportional to how many values are stored. The nodes keep a left child and a right child. The increasing order comes from walking those children under the ordering rule. The tree does not have to stay balanced.

## Check

After inserting 5, 3, 7, 2, and 4, which of those values belong in the left subtree of 5?

[The drill](../../../lessons/the-drill.md)
