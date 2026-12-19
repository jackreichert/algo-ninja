# Grid distance

A floor plan has open tiles, walls, one start, and one exit. How many steps is the shortest walk?

## Contract

```python
def grid_distance(plan: list[str]) -> int | None:
```

```javascript
export function gridDistance(plan) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Each string is a row.

- `.` is open.
- `#` is a wall.
- `S` is the start. There is one.
- `E` is the exit. There is one.

Steps are up, down, left, and right. Diagonals do not count. Return the number of steps. Return `None` when no path exists.

Raise `ValueError` when the plan is empty, rows have different lengths, a cell is not one of those four characters, or the plan does not contain exactly one `S` and exactly one `E`.

Do not change `plan`.

## Examples

```text
S.
.#
.E
```

The shortest walk is three steps: down, down, right.

`S#E` on one row has no walk, so the result is `None`.

`SE` on one row is one step.

## Constraints

- Up to a few hundred cells on a side.
- Aim for one visit per cell.

## In the interview

Now return a shortest route as well as its length. What would you record as you explore? Explain how you could choose consistently between two routes of equal length.

```bash
uv run dojo test 52
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
