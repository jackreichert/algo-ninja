# Ordered tree

Decide whether a binary tree is strictly ordered. Strict means smaller on the left and larger on the right, with no equal values.

## What you are given

You do not build the tree. Each node stores an integer, a left link, and a right link. A link is empty, or it is another node.

The root is the node you are handed. A missing root means there is no tree.

A subtree is a child plus every node you reach by following links downward from that child.

The order is about whole subtrees. It is not enough that each child sits on a legal side of its own parent. A value deep on the left still has to be smaller than every ancestor it sits under. A value deep on the right still has to be larger than every ancestor it sits under.

Equal values are not ordered. A copy of a value anywhere in that node's subtree fails, including a child with the same value.

## Contract

The node class is given. Write the function.

```python
class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right

def ordered_tree(root: Node | None) -> bool:
```

```javascript
export class Node {
  constructor(value, left = null, right = null) {}
}

export function orderedTree(root) {}
```

Return `True` when every node meets both rules below. Return `False` otherwise.

- Every value in its left subtree is smaller than its value.
- Every value in its right subtree is larger than its value.

An empty tree is ordered. A single node is ordered. Leave every node unchanged.

In JavaScript, a missing root is `null`. Return booleans, not `null`.

## Examples

```text
        8
       / \
      3   10
     / \    \
    1   6    14
       / \
      4   7
```

This tree is ordered. 4 and 7 sit under 6, and all four of 1, 4, 6, and 7 are smaller than 8. 14 is larger than 10, and both are larger than 8.

```text
    5
   / \
  1   4
     / \
    3   6
```

This tree is not ordered. 4 is the right child of 5, but 4 is smaller than 5. 3 is also in that right subtree and is smaller than 5.

Comparing a parent only with its own children is not the check. This tree fails even though each child is on a legal side of its parent:

```text
  5
 /
3
 \
  6
```

3 is smaller than 5, and 6 is larger than 3. 6 is still in the left subtree of 5, and 6 is not smaller than 5.

The same kind of failure on the right:

```text
10
 \
  20
 /
15
/
9
```

20 is larger than 10, 15 is smaller than 20, and 9 is smaller than 15. 9 is still in the right subtree of 10, and 9 is not larger than 10.

A child equal to its parent fails on either side. Both of these are unordered:

```text
  2          2
 /            \
2              2
```

The left drawing is a left child. The right drawing is a right child. A node `0` with left `-2` and right `2` is ordered. Negative values are ordinary integers. The right child `2` is larger than `0`. A right child equal to its parent would not be.

## Constraints

- Up to a few hundred nodes.
- Values are integers and may be negative.

## In the interview

Construct a tree where every child is on the correct side of its parent but the tree as a whole is invalid. Which node violates the contract?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 47
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
