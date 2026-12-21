# Zigzag rows

A tree node is `[value, left, right]`. A missing child is `None`. An empty tree is `None`. Return the rows of the tree, then reverse every second row.

Row bands, kata 43, keeps every row left to right. Here the first row stays left to right, and each later row flips that direction. A row is link distance from the root, not value order. An empty tree returns `[]`.

## Contract

```python
def zigzag_rows(root: list | None) -> list[list[int]]:
```

```javascript
export function zigzagRows(root) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
zigzag_rows([3, [9, None, None], [20, [15, None, None], [7, None, None]]]) == [[3], [20, 9], [15, 7]]
zigzag_rows(None) == []
zigzag_rows([1, None, [2, None, [3, None, None]]]) == [[1], [2], [3]]
```

The second row is `20` then `9`, right child before left child. The third row goes back to left to right, `15` then `7`. The right spine `[1, 2, 3]` never shows a flip because each row has one node.

## Constraints

- Read rows by link distance, starting at the root.
- Reverse rows 2, 4, 6, and so on. Row 1 stays left to right.
- Do not sort a row by value.

## In the interview

Row bands already groups nodes by link distance. What do you change before you append a row?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 101
```
