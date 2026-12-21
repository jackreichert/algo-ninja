# Row bands

List the values in a binary tree one row at a time. A row is every node the same number of steps down from the root.

## What you are given

You do not build the tree. The node class is already written. Each node stores three things: an integer, a left link, and a right link. A link is empty, or it is another node.

The root is the node you are handed. A missing root means there is no tree.

The distance of a node is how many links you follow to reach it from the root. The root is distance 0. Its children are distance 1. Their children are distance 2. One row, or band, is every node at the same distance.

## Contract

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

Return one list per row, starting at distance 0. The first list is the root's value alone, when a root exists.

Inside a row, read left to right:

1. Take the parents in the previous row, from left to right.
2. For each parent, take the left child and then the right child.
3. Skip a missing child. Do not leave an empty place in the list.

The order is the sides the tree already has. It is not numeric order.

Return `[]` when `root` is missing. Leave every node unchanged. Do not rewrite `value`, `left`, or `right`.

In JavaScript, `root` is `null` when the tree is missing.

## Examples

```text
    1
   / \
  2   3
 / \
4   5
```

`row_bands` returns `[[1], [2, 3], [4, 5]]`.

The root is its own row. The next row is its left child 2, then its right child 3. The last row is the children of 2, left then right: 4, then 5. Node 3 has no children, so nothing from 3 is added to that row.

A single node `7` returns `[[7]]`. A missing root returns `[]`.

```text
1
 \
  2
   \
    3
```

Every node is the right child of the one above it. Each row has one value. The result is `[[1], [2], [3]]`. A chain down the left side is the same shape: `[[1], [2], [3]]`.

```text
    1
   / \
  2   3
       \
        4
```

The rows are `[[1], [2, 3], [4]]`. The last row has only 4. Node 2 has no child, and the left link of 3 is empty, so neither of those places appears in the list.

```text
      0
     / \
    1   2
     \ /
     4 3
```

Node 4 is the right child of 1. Node 3 is the left child of 2. The rows are `[[0], [1, 2], [4, 3]]`. 4 comes before 3 because parent 1 comes before parent 2. The side a child sits on does not swap them across parents.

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
