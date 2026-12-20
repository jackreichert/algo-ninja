# Row bands

Group the values of a binary tree by their distance from the root.

## Contract

The node class is given. Write the function.

```python
class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right

def row_bands(root: Node | None) -> list[list[int]]:
```

```javascript
export class Node {
  constructor(value, left = null, right = null) {}
}

export function rowBands(root) {}
```

Return one list per level, starting with the root alone. Each level contains the values of all nodes at that depth in left-to-right order. Children of an earlier parent precede those of a later parent. Within a pair, the left child comes first. Omit missing children.

Return `[]` for an empty tree. Leave the tree unchanged.

## Examples

```text
    1
   / \
  2   3
 / \
4   5
```

The rows are `[[1], [2, 3], [4, 5]]`.

A single node `7` returns `[[7]]`.

## Constraints

- Up to a few hundred nodes.
- Aim for one visit per node.

## In the interview

Compare a tree shaped like a chain with a complete tree of the same size. Excluding the result, how much temporary storage does your traversal need in each case?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 43
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
