# Gate times

`0` is a gate, `-1` is an empty room, and `-2` is a wall. Return a new grid where each empty room holds its distance to the nearest gate.

Mold spread, kata 53, spreads from every mold at once. Here the gates spread together. Walls and gates stay as they are. An empty room that cannot reach a gate stays `-1`. Do not change the caller's grid.

## Contract

```python
def gate_times(grid: list[list[int]]) -> list[list[int]]:
```

```javascript
export function gateTimes(grid) {}
```

Write `solution.py` and `solution.js`.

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

Mold spread fills every open neighbor. What do you write in each room, and where does the first wave start?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 106
```
