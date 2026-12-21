# Tree width

A tree node is `[value, left, right]`. A missing child is `None`. An empty tree is `None`. Return the number of edges on the longest path between any two nodes.

Bent path, kata 49, is the richest path. This path is the longest, counted in edges, and it does not have to pass through the root. An empty tree is 0. A single node is 0, because it has no edge.

## Contract

```python
def tree_width(root: list | None) -> int:
```

```javascript
export function treeWidth(root) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
tree_width([1, [2, [4, None, None], [5, None, None]], [3, None, None]]) == 3
tree_width(None) == 0
tree_width([1, None, None]) == 0
```

The path `4-2-1-3` has three edges. Counting nodes would say 4. A single node has a path of one node and zero edges.

## Constraints

- The tree is a nested list. Do not change it.
- Count edges, not nodes.
- The longest path may bend through any node, not only the root.

## In the interview

Bent path adds values along a bend. What do you add instead when every edge counts the same?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 100
```
