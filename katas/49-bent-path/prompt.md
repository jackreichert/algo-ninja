# Bent path

Each node holds an integer score, which may be negative. A path is a chain of parent and child links. It may bend: it may go up through a node and down the other side. It may also be a single node. Return the largest sum of any path.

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

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

An empty tree returns `None`.

## Examples

```python
bent_path(Node(1, Node(2), Node(3))) == 6
bent_path(Node(-1, Node(-2), None)) == -1
bent_path(None) is None
```

`2 + 1 + 3` is 6. The path through `-2` and `-1` sums to `-3`, which loses to the single node `-1`.

## Constraints

- Up to a few thousand nodes.
- Aim for one walk, O(n) time, O(height) stack memory.

## In the interview

Leaf totals only sums root-to-leaf paths. What extra choice does a bend require at each node?

```bash
uv run dojo test 49
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
