# Bent path

Find the largest sum of node scores along any nonempty path in a binary tree.

## Contract

The node class is given. Write the function.

```python
class Node:
    def __init__(self, value: int, left: Node | None = None, right: Node | None = None):
        self.value = value
        self.left = left
        self.right = right

def bent_path(root: Node | None) -> int | None:
```

```javascript
export class Node {
  constructor(value, left = null, right = null) {}
}

export function bentPath(root) {}
```

A path may start and end anywhere. Consecutive nodes must share a parent-child link, which can be followed in either direction. No node may appear twice. A single node is a valid path.

Return the greatest sum of the scores on such a path, including both endpoints. Scores may be negative. Return `None` for an empty tree.

In JavaScript, use `null` for `None`.

## Examples

```python
bent_path(Node(1, Node(2), Node(3))) == 6
bent_path(Node(-1, Node(-2), None)) == -1
bent_path(None) is None
```

`2 + 1 + 3` is 6. The path through `-2` and `-1` sums to `-3`, which loses to the single node `-1`.

## Constraints

- Up to a few thousand nodes.
- Aim for one walk, O(n) time, O(height) extra memory.

## In the interview

If the caller also needs the endpoints of a best path, how would you identify them when several nodes have equal scores?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 49
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
