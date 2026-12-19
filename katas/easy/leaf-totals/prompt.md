# Leaf totals

Each node holds an integer score. Return the total along every path from the root to a leaf, left to right.

## Contract

The node class is given. Write the function. Plain tree, kata 41, is this node.

```python
class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right

def leaf_totals(root: Node | None) -> list[int]:
```

```javascript
export class Node {
  constructor(value, left = null, right = null) {}
}

export function leafTotals(root) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

A leaf has no children. A node with one child is not a leaf.

An empty tree returns an empty list. A single node returns a one-item list of that score.

Do not change the tree.

## Example

```text
    1
   / \
  2   3
 / \
4   5
```

The paths are `1-2-4`, `1-2-5`, and `1-3`. The totals are `[7, 8, 4]`.

## Constraints

- Up to a few hundred nodes.
- Scores are integers and may be negative.

## In the interview

Two leaves have the same total. How would you extend the result to show each full path? Account for the cost of copying paths in a deep tree.

```bash
uv run dojo test 42
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
