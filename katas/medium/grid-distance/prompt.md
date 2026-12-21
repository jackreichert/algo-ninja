# Grid distance

Find the fewest steps from the start to the exit on a rectangular floor plan.

## What you are given

`plan` is a list of strings. Each string is one row. Each character is one cell. Rows are not nested lists.

`S` is the start. `E` is the exit. `.` is open floor. `#` is a wall. No other character is a cell.

One step moves to the cell directly above, below, left, or right. You may not step past the edge. You may not step on a wall. A diagonal neighbor is not a step. Cells that touch only at a corner are not neighbors.

The start and the exit are cells you can stand on. The length of a walk is the number of steps. Standing on `S` is 0 steps. The step that lands on `E` counts. If `S` and `E` are neighbors, the distance is 1, not 0.

The result is that number of steps for a shortest walk. It is not a particular route. Walls can force a walk longer than the diagonal gap between `S` and `E`. If every walk is blocked, there is no distance.

## Contract

```python
def grid_distance(plan: list[str]) -> int | None:
```

```javascript
export function gridDistance(plan) {}
```

Return the fewest steps. Return `None` when no walk from `S` to `E` exists.

Raise `ValueError` when the plan is empty, a row is a different length from the others, a character is not `S`, `E`, `.`, or `#`, or the plan does not contain exactly one `S` and exactly one `E`. An empty row has neither, so it is invalid here.

Leave `plan` unchanged. Do not write into the strings.

In JavaScript, use `null` for `None` and throw `Error` for `ValueError`.

## Examples

```text
S .
. #
. E
```

```python
grid_distance(["S.", ".#", ".E"]) == 3
grid_distance(["S#E"]) is None
grid_distance(["SE"]) == 1
grid_distance(["S.E"]) == 2
```

On the first plan the shortest walk is down, down, and right. That is 3 steps. The wall blocks the other side. The plan is still `["S.", ".#", ".E"]` afterward.

`S#E` on one row has a wall between the start and the exit. The result is `None`, not a large number.

`SE` is one step. `S.E` is two steps: right onto the open cell, right onto `E`.

```text
S
E
```

`["S", "E"]` is one step, downward.

```text
S #
# E
```

The exit touches the start only at a corner. `["S#", "#E"]` is `None`.

```text
S E
. .
```

`["SE", ".."]` is 1. The open cells on the next row do not make a shorter walk.

```text
S .
# #
. E
```

`["S.", "##", ".E"]` is `None`. The middle row is a wall from edge to edge.

These plans raise `ValueError`: `[]`, `["S.", "E"]` (unequal rows), `["SX"]` (bad character), `["SS"]` (two starts, no exit), `["EE"]`, `[".."]`, `["SEE"]` (two exits), `[""]`.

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
