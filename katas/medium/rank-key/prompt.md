# Rank key

The tree is a strict binary search tree stored as `[value, left, right]`. A missing child is `None`. Return the `k`th smallest value, counting from 1. Closest value, kata 46, finds a nearby key. This counts.
`k` is in range, so the tree is not empty and the rank exists. Equal keys do not occur. Leave the tree unchanged.

## Contract

```python
def rank_key(tree: list | None, k: int) -> int:
```

```javascript
export function rankKey(tree, k) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
tree = [3, [1, None, [2, None, None]], [4, None, None]]
rank_key(tree, 1) == 1
rank_key(tree, 3) == 3
```

The sorted order of that tree is 1, 2, 3, 4. Rank 1 is the leftmost 1, not the root. Rank 3 is the root, because two smaller keys sit on its left.

## Constraints

- Up to a few thousand nodes.
- `k` counts from 1 and is always a real rank in this tree.
- Do not change the nested lists.

## In the interview

Closest value walks toward one key. Which walk visits the keys from small to large, and when do you stop for rank `k`?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 131
```
