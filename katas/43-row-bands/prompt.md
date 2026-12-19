# Row bands

A tree stores one integer at each node. Report the values row by row, left to right.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Each inner list is one row. The root is the first row. Children of a row form the next row, left child before right child.

An empty tree returns an empty list.

Do not change the tree.

## Example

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

```bash
uv run dojo test 43
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
