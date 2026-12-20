# Ordered tree

Decide whether a binary tree satisfies the strict ordering of a binary search tree.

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

Return `True` if every node meets both conditions below and `False` otherwise.

- Every value in its left subtree is smaller than its value.
- Every value in its right subtree is larger than its value.

Duplicates violate the ordering. An empty tree is ordered. Leave the tree unchanged.

## Examples

```text
    8
   / \
  3   10
 / \    \
1   6    14
```

The first tree returns `True`.

```text
    5
   / \
  1   4
     / \
    3   6
```

The second tree returns `False`. Both `4` and `3` are in the right subtree of `5`, yet both are smaller than `5`.

A single node is ordered. A node with a child of the same value is not.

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
