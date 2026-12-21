# All pairs

`grid[i][j]` is the weight of an edge from `i` to `j`, or `None` when there is no edge. `grid[i][i]` is 0. Return a new matrix of shortest paths between every pair. Cheapest route is one source. This is every pair.
Weights may be negative. There is no negative cycle. `None` in the result means no path exists. Do not treat a missing edge as 0. Leave `grid` unchanged.

## Contract

```python
def all_pairs(grid: list[list[int | None]]) -> list[list[int | None]]:
```

```javascript
export function allPairs(grid) {}
```

Write `solution.py` and `solution.js`. In JavaScript, use `null` for `None`.

## Examples

```python
all_pairs([[0, 3, None], [None, 0, 1], [None, None, 0]]) == [
    [0, 3, 4],
    [None, 0, 1],
    [None, None, 0],
]
```

There is no direct edge from 0 to 2. The path `0 → 1 → 2` costs 4, so that cell becomes 4. The `None` cells in the lower rows stay `None` because nothing reaches backward.

## Constraints

- Up to 100 cities. Cubic time is the aim.
- Weights are integers and may be negative. No negative cycle.
- Return a new matrix. A missing path stays `None`, not 0.

## In the interview

One source leaves the other rows blank. What extra index lets every pair fall out of the same relaxation?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 128
```
