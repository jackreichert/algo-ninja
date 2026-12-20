# Grid distance

Find the fewest steps needed to walk from the start to the exit on a rectangular floor plan.

## Contract

```python
def grid_distance(plan: list[str]) -> int | None:
```

```javascript
export function gridDistance(plan) {}
```

Each string in `plan` is a row. The symbols `S` and `E` mark the start and exit, `.` marks open floor and `#` marks a wall.

One step moves to a neighboring cell above, below, left or right. Stay inside the plan and avoid walls. Return the length of the shortest walk in steps, counting the move onto `E`. Return `None` if no walk exists.

Raise `ValueError` if the plan is empty, row lengths differ, a symbol is invalid, or there is anything other than exactly one `S` and one `E`. Leave `plan` unchanged.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```text
S.
.#
.E
```

For `["S.", ".#", ".E"]`, the shortest walk goes down, down and right. The result is `3`.

`S#E` on one row has no walk, so the result is `None`.

`SE` on one row is one step.

## Constraints

- Up to a few hundred cells on a side.
- Aim for one visit per cell.

## In the interview

If the caller also needed a shortest route, how would you choose consistently among routes of equal length? How much extra memory would your design use?

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 52
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
