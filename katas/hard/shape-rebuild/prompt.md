# Shape rebuild

`preorder` and `inorder` describe one binary tree. Values are unique. Return the nested tree `[value, left, right]`.

Flat tree, kata 50, stores one walk. This rebuilds from two walks. Empty walks return `None`, not an empty list. The shape comes from the walks, not from comparing values as a search tree.

## Contract

```python
def shape_rebuild(preorder: list[int], inorder: list[int]) -> list | None:
```

```javascript
export function shapeRebuild(preorder, inorder) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
shape_rebuild([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]) == [3, [9, None, None], [20, [15, None, None], [7, None, None]]]
shape_rebuild([], []) is None
```

9 sits left of 3 in the inorder walk, so 9 is the left child. 15 sits between 3 and 20, so 15 is left of 20, and 7 is right of 20. Two empty walks are `None`.

## Constraints

- Values are unique. Both walks describe the same tree.
- Preorder visits a node before its children. Inorder visits the left subtree, the node, then the right subtree.
- Empty walks return `None`.

## In the interview

Flat tree can replay one walk only with markers for missing children. Why is the second walk enough to drop those markers?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 103
```
