# Wire span

Each point is `[x, y]`. You may wire any pair. The cost of a wire is the Manhattan distance, `|x1 - x2| + |y1 - y2|`. Return the minimum cost to connect every point.

A point can reach another through intermediate points. One point costs 0. The span connects every point and does not need a cycle.

## Contract

```python
def wire_span(points: list[list[int]]) -> int:
```

```javascript
export function wireSpan(points) {}
```

## Examples

```python
wire_span([[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]) == 20
wire_span([[0, 0]]) == 0
```

The five points connect for 20: the wires of length 3, 4, 4, and 9. Adding every short wire would pay for a cycle. One point needs no wire.

## Constraints

- Leave the input data unchanged.
- Distance is Manhattan, not straight-line Euclidean distance.
- Every point must be connected to every other point through wires.
- One point, or no points, costs 0.

## In the interview

Can two minimum-cost networks use different wires? Give a small example.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 112
```
