# Lesson: Even tree

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

An even tree is a binary search tree that also limits how lopsided any node may become. The search rule is the usual one. Every value in a left subtree is smaller than the node, and every value in a right subtree is larger. The values are distinct.

The height of a node is the number of nodes on a longest path from that node down to a leaf. A leaf has height 1. A missing child has height 0. The height of a node is one more than the larger height of its two children. An empty tree has height 0.

The balance rule sits on top of those heights. At every node, after every insertion, the heights of the two subtrees differ by at most one. The gap is measured everywhere, at the root and at every descendant.

## Why it matters

A search tree with only the ordering rule can become a chain. Insert the values in sorted order and each new value hangs under the previous one. The height equals the number of values, and a lookup walks every one of them. The tree has turned back into a list.

The balance rule stops that collapse. A node whose child heights differ by two or more is illegal, even when every value sits on the correct side. A chain of three nodes is the smallest case. The leaf has height 1 and the middle node has height 2. The top node's empty side has height 0, so the gap at the top is 2 and the chain is illegal.

A check of the root alone can miss a chain buried under a child. The contract requires the gap at every node. That keeps the height logarithmic in the number of values.

## How it is used

An ordered map uses this shape so a lookup stays logarithmic, including after sorted inserts. A database index uses it for the same reason. An inorder walk still lists the keys from smallest to largest.

## On this kata

The tree starts empty, so the height is 0 and inorder returns an empty list. Insert adds a missing value and leaves a duplicate unchanged. Contains reports membership. Inorder returns the values from smallest to largest. Height uses the definition above.

Insert 1, then 2, then 3. Inorder is [1, 2, 3], and the height is 2. A chain would have height 3, so that shape is illegal. The same height, 2, holds after inserting 3, then 2, then 1, and after 3, 1, 2, and after 1, 3, 2.

Insert 1 through 7. Inorder is [1, 2, 3, 4, 5, 6, 7], and the height is 3. A full tree on seven nodes has that height.

The repair happens on the way back from an ordinary search-tree insert. At each ancestor, compare the heights of the two children. A gap of at most one is legal, and the walk continues. A gap of two is a local rotation, and there are four shapes.

If the taller child is on the left, and that child's left side is at least as tall as its right side, rotate right at the ancestor. The left child becomes the parent. The old parent becomes its right child. The old left child's right subtree, if any, becomes the old parent's left subtree.

If the taller child is on the left and that child's right side is taller, rotate left at the child first, then right at the ancestor.

The two right-heavy shapes are the mirrors. A straight right spine rotates left at the ancestor. A right child whose left side is taller rotates right at the child, then left at the ancestor.

After the rotation, the heights along the repaired path are recomputed. One insert repairs at most one gap, because a legal tree was unbalanced by a single new leaf. Search follows the ordering rule and does not rotate.

Each insert, each search, and each height read takes time proportional to the logarithm of the number of values. The inorder list takes time proportional to the number of values. The nodes keep a left child and a right child.

## Check

After the insertions 1, then 2, then 3, why is a straight chain of those three values illegal?

[The drill](../../../lessons/the-drill.md)
