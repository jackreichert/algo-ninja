# Square sums

Return the fewest perfect squares that sum to `n`. A perfect square is `1`, `4`, `9`, and so on. The squares may repeat.
`n` is at least 0. Zero needs 0 squares. One needs a single 1. Taking the largest square first is not always the fewest squares.

## Contract

```python
def square_sums(n: int) -> int:
```

```javascript
export function squareSums(n) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
square_sums(12) == 3
square_sums(13) == 2
square_sums(0) == 0
```

12 is `4 + 4 + 4`, three squares. It is not two squares. 13 is `4 + 9`, two squares. 0 needs nothing, so the count is 0 rather than a pile of zeros.

## Constraints

- `n` is at least 0 and at most `10_000`.
- Squares may be repeated. Order does not matter.
- Return the count, not the squares.

## In the interview

Taking the largest square first is not always the fewest. What does the cell for `n` remember so a smaller square can win?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 140
```
