# Lesson: Bent path

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A path in a binary tree is a sequence of nodes in which each step follows a parent-child link. The link may be used toward the parent or toward the child. No node repeats. The path may start at any node and end at any node. A single node is a path. The sum of a path is the sum of the scores on it, and both endpoints count.

Every nonempty path has a highest node, the node on the path closest to the root. From that node the path goes only downward. It may extend into the left subtree, into the right subtree, or into both. Extending into both is the bend. A path that never bends is the special case where one of those two extensions is empty.

## Why it matters

The best root-to-leaf sum forces the path to start at the root and end at a leaf. The path wanted here can sit inside one subtree, and it can turn at its highest node.

The best path inside a subtree may not touch the child hanging off the current node. A parent can extend only a straight chain that starts at that child. The bend is recorded as a candidate at the node where it happens, and it is not handed upward.

## How it is used

A line of profits asks for the contiguous stretch with the best total. On a line that stretch cannot turn. The same question on a tree allows one turn through an ancestor. A cost tree uses it when a charge runs from one leaf, through a shared parent, and down into another leaf.

## On this kata

The downward gain of a node is the best sum of a path that starts there and steps only to children. It equals the node's score plus the larger child's downward gain, when that child's gain is positive. A negative child gain is dropped, and a missing child contributes nothing.

The best path whose highest node is the current one equals the node's score, plus the left child's downward gain when that gain is positive, plus the right child's downward gain when that gain is positive. Those child gains do not include the current score. Consider this candidate at every node. The answer is the largest one. A single negative node can win when every score is negative.

On root 1 with children 2 and 3, the child gains are 2 and 3. The bend at 1 is 2 + 1 + 3 = 6. On root -1 with left child -2, the path through both sums to -3. The gain of -2 is negative, so it is dropped, and the single node -1 wins. An empty tree returns nothing.

One walk computes each gain after its children. Time is linear in the number of nodes. The stack follows the height. The tree stays unchanged.

## Check

Why does the path through -2 and -1 lose to the single node -1?

[The drill](../../../lessons/the-drill.md)
