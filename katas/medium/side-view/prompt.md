# Side view

The tree is `[value, left, right]`. A missing child is `None`. An empty tree is `None`. Return the last node of each row, in left-to-right order. Row bands lists the whole row. This keeps only the last node.
A row is link distance from the root, not a comparison of values. A left child can be the last node of its row when nothing sits to its right. Leave the tree unchanged.

## Contract

```python
def side_view(tree: list | None) -> list[int]:
```

```javascript
export function sideView(tree) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
side_view([1, [2, None, [5, None, None]], [3, None, [4, None, None]]]) == [1, 3, 4]
side_view([1, [2, [4, None, None], None], None]) == [1, 2, 4]
side_view(None) == []
```

The second row is 2 then 3, so the side view keeps 3 and drops 2. The third row is 5 then 4, so it keeps 4. On the left-leaning tree the second row's only node is 2, so 2 is kept.

## Constraints

- Up to a few thousand nodes.
- Rows are breadth-first, left child before right child.
- An empty tree returns `[]`. Do not change the tree.

## In the interview

Row bands keeps every node in the row. Which node of that row is the side view, and why is it not always the right child of the root?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 132
```
