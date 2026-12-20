# Lesson: Leaf totals

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

A root-to-leaf path is the chain of nodes from the root down to one leaf. A leaf is a node with no children. The path includes the root and the leaf. Its total is the sum of the scores on that chain.

A tree has one such path for each leaf. Paths that split lower down share the scores near the root. Left-to-right order finishes every leaf under the left child before any leaf under the right child. Two paths may add up to the same number. Both totals stay in the result.

## Why it matters

A flat sum walks the collection once and adds every score a single time. That answers a different question. A path total counts an ancestor once for every leaf under it, because that ancestor sits on every one of those paths.

Skipping a negative score would describe a route that jumps over a node. The path defined here cannot jump. Every score from the root to the leaf stays in the sum, including a negative one. The partial sum carried down the chain is what makes the shared prefix cheap. You add an ancestor when you first step on it, and every leaf below reuses that work.

## How it is used

A game that charges a cost for each decision adds those costs along the choices that reach an ending. Each ending is a leaf, and the list of ending scores is this problem.

A query planner can add the cost of each operator from the root expression down to a particular input. A file report that charges every directory's overhead to each file inside it is the same sum. The directory sits on many root-to-file paths, so its size appears in many totals.

## On this kata

Walk depth first, and carry the sum of the scores from the root to the current node. Visit the left subtree before the right subtree. At a leaf, append the carried sum. At a node with a child, the child receives the carried sum plus the child's own score. The root starts with its own score and a carried sum of zero from above.

An empty tree has no leaves and returns an empty list. A single node is a leaf, so the result is a one-element list holding that score. The tree itself is left unchanged.

Take the prompt's tree. The root holds 1. Its left child holds 2, and that node has children 4 and 5. Its right child holds 3, and 3 is a leaf. The left walk reaches 4 with 1 + 2 + 4 = 7. It reaches 5 with 1 + 2 + 5 = 8. The right walk reaches 3 with 1 + 3 = 4. The result is [7, 8, 4].

Each node is entered once, so the time is linear in the number of nodes. The call stack holds one chain from the root, so the extra memory is proportional to the height. Scores may be negative. You still add them.

## Check

In the prompt's tree, which three scores add up to the total 8?

[The drill](../../../lessons/the-drill.md)
