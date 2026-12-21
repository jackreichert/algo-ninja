# Cheap path

`grid` holds nonnegative integers. Start at the top left and finish at the bottom right, moving only right or down. Return the minimum sum of the cells you stand on, including both ends.

The result is a sum, not a count of paths. Blocked paths counts routes. Here every cell is open and has a toll, and you want the cheapest route. A one-cell grid returns that cell.

## Contract

```python
def cheap_path(grid: list[list[int]]) -> int:
```

```javascript
export function cheapPath(grid) {}
```

## Examples

```python
cheap_path([[1, 3, 1], [1, 5, 1], [4, 2, 1]]) == 7
cheap_path([[2]]) == 2
```

One cheapest route is `1, 3, 1` across the top and then `1, 1` down the right side. The sum is 7. The route down the left side and across the bottom sums to 9. The center 5 is a toll, not a wall. A grid of just `2` includes that only cell.

## Constraints

- Every toll is a nonnegative integer.
- The grid is nonempty and rectangular.
- Moves are only right or down. Leave `grid` unchanged.

## In the interview

Give two paths with equal cost and different cell values. How would you choose one consistently?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 156
```
