# Leaf totals

Return the sum of the values along each path from the root down to a leaf.

## What you are given

You do not build the tree. The node class is already written. Each node stores three things: an integer, a left link, and a right link. A link is empty, or it is another node.

The root is the node you are handed. A missing root means there is no tree.

A leaf is a node whose left link and right link are both empty. A node with only one child is not a leaf. The path continues through that one child.

A path starts at the root and follows links downward to a leaf. The total adds every value on that path, including the root and the leaf. Scores may be negative. A total may be zero or negative.

Return one total per leaf. Walk the left subtree's leaves first, in this same order, then the right subtree's leaves. A lone child is that side's only contribution.

The order is the sides of the tree. It is not numeric order of the totals. Two paths with the same sum produce two entries. Do not collapse them.

Return `[]` when the root is missing. A single node is a leaf. Its total is its own value.

Leave every node unchanged. Do not rewrite `value`, `left`, or `right`. A second call on the same root returns the same totals.

In JavaScript, `root` is `null` when the tree is missing.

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

## Examples

```text
    1
   / \
  2   3
 / \
4   5
```

The paths are `1 → 2 → 4`, `1 → 2 → 5`, and `1 → 3`. The totals are `[7, 8, 4]`. Node `3` is a leaf because both of its links are empty. Node `2` is not a leaf.

```text
1
 \
  2
   \
   -3
```

There is one leaf, the node `-3`. The total is `1 + 2 + (-3)`, which is `0`. The result is `[0]`. It is not one entry per node.

A chain down the left side, `1` then `2` then `3`, has one leaf. The total is `[6]`.

```text
   -1
   / \
 -2   5
```

The left leaf comes first. The totals are `[-3, 4]`.

```text
      4
     / \
   -1   2
         \
         -3
```

The left path sums to `3`. The right path sums to `4 + 2 + (-3)`, which is also `3`. The result is `[3, 3]`. It is not `[3]`.

A missing root returns `[]`. A single node `4` returns `[4]`.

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
