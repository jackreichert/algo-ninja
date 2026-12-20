# Leaf totals

Return the sum of the scores along each root-to-leaf path in a binary tree.

## Contract

The node class is given. Write the function.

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

A leaf has no children. Include both endpoints in the sum. Return one total per leaf in left-to-right order, keeping repeated totals when paths have equal sums.

Return `[]` for an empty tree and `[root.value]` for a single node. Leave the tree unchanged.

## Examples

```text
    1
   / \
  2   3
 / \
4   5
```

The paths are `1 → 2 → 4`, `1 → 2 → 5`, and `1 → 3`. The totals are `[7, 8, 4]`.

## Constraints

- Up to a few hundred nodes.
- Scores are integers and may be negative.

## In the interview

Two leaves have the same total. How would you extend the result to show each full path? Account for the cost of copying paths in a deep tree.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 42
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
