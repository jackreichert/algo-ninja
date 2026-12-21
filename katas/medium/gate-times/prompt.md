# Gate times

`0` is a gate, `-1` is an empty room, and `-2` is a wall. Return a new grid where each empty room holds its distance to the nearest gate.

All gates are available from the start. Walls and gates stay as they are. An empty room that cannot reach a gate stays `-1`. Do not change the caller's grid.

## Contract

```python
def gate_times(grid: list[list[int]]) -> list[list[int]]:
```

```javascript
export function gateTimes(grid) {}
```

## Examples

```python
gate_times([[-1, 0, -2], [-1, -1, -1]]) == [[1, 0, -2], [2, 1, 2]]
gate_times([[-2]]) == [[-2]]
```

The room beside the gate becomes 1. The rooms one step further become 2. The wall stays `-2`. A room behind a wall stays `-1` even when a gate sits on the other side.

## Constraints

- Move up, down, left, and right. Do not pass through walls.
- Distance is the number of steps. A gate's distance is 0.
- Return a new grid.

## In the interview

How would the output change if the only gate became a wall?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 106
```
