# Ordered tree

Decide whether a binary tree is a search tree. Every value in a left subtree is smaller than the node. Every value in a right subtree is larger.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Equal values are out of order. An empty tree is ordered.

Do not change the tree.

## Examples

```text
    8
   / \
  3   10
 / \    \
1   6    14
```

That tree is ordered.

```text
    5
   / \
  1   4
     / \
    3   6
```

That tree is not ordered. `3` sits in the right subtree of `5`, and `3` is smaller than `5`.

A single node is ordered. A node with a child of the same value is not.

## Constraints

- Up to a few hundred nodes.
- Values are integers and may be negative.

## In the interview

Construct a tree where every child passes a comparison with its parent but the whole tree is invalid. What information must survive the trip down from the root?

```bash
uv run dojo test 47
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
