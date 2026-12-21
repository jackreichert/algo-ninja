# Hull points

`points` holds unique points `[x, y]`. Return the convex hull counter-clockwise.

Start at the lowest point. If several points share that height, start at the leftmost of them. Drop the midpoints of a straight edge. Keep only the corners. A single point is its own hull. An empty list returns `[]`.

## Contract

```python
def hull_points(points: list[list[int]]) -> list[list[int]]:
```

```javascript
export function hullPoints(points) {}
```

Write `solution.py` and `solution.js`.

## Examples

```python
hull_points([[0, 0], [0, 2], [2, 0], [2, 2], [1, 1]]) == [[0, 0], [2, 0], [2, 2], [0, 2]]
hull_points([[0, 0], [1, 1], [2, 2]]) == [[0, 0], [2, 2]]
```

`[1, 1]` sits inside the square, so it is not a corner. The walk starts at `[0, 0]`, the lowest point, and goes counter-clockwise along the square. On the diagonal, `[1, 1]` is the midpoint of a straight edge, so only the two ends remain.

## Constraints

- Points are unique integer coordinates.
- Up to `10_000` points.
- Leave `points` unchanged.
- The cross product is exact. In JavaScript, compute it with bigint so a large shallow corner is not treated as a straight edge.

## In the interview

A turn from `a` to `b` to `c` is a right turn or a straight step when the cross product is not positive. Why do you pop `b` in both of those cases?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 191
```
