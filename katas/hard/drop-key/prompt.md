# Drop key

The tree is a strict binary search tree stored as `[value, left, right]`. A missing child is `None`. Delete `key` and return a new tree.

Search tree, kata 44, inserts. Ordered tree, kata 47, only checks. When the deleted node has two children, put the smallest value of the right subtree in its place, then delete that successor from the right subtree. A missing key returns the same shape. Do not change the caller's lists.

## Contract

```python
def drop_key(root: list | None, key: int) -> list | None:
```

```javascript
export function dropKey(root, key) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
drop_key([5, [3, [2, None, None], [4, None, None]], [6, None, [7, None, None]]], 3) == [5, [4, [2, None, None], None], [6, None, [7, None, None]]]
drop_key([1, None, None], 9) == [1, None, None]
drop_key([1, None, [2, None, None]], 1) == [2, None, None]
```

Deleting 3, which has children 2 and 4, puts 4 in that place and leaves 2 under it. 4 had no left child, so deleting the successor closes the hole. Deleting a missing 9 returns the same shape. Deleting 1 when its only child is 2 returns that child.

## Constraints

- The tree is a strict search tree. Keys are unique.
- Two children: the successor is the smallest value in the right subtree.
- Return a new tree. A missing key keeps the same shape.

## In the interview

Search tree only adds a leaf. Which node do you copy when the deleted key has two children?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 102
```
