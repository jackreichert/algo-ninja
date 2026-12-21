# Open wings

Count the separate wings of open floor in a rectangular floor plan.

## What you are given

`plan` is a list of strings. Each string is one row. Each character is one cell. Rows are not nested lists.

`.` is open floor. `#` is a wall. No other character is a cell.

A wing is a set of open cells that can reach each other. One step moves up, down, left, or right, and only onto open floor. You may not step through a wall or past the edge. Cells that touch only at a corner are not connected. Diagonal contact does not join a wing.

An isolated open cell is a wing of its own. The result is how many wings there are. It is not the number of open cells, unless every open cell is isolated.

Walls are not wings. A plan with no open cells has zero wings. That includes an empty plan, a plan whose rows are empty strings, and a plan made only of walls. Empty rows are valid when they all have the same length. They are not an error.

## Contract

```python
def count_open_wings(plan: list[str]) -> int:
```

```javascript
export function countOpenWings(plan) {}
```

Return the number of wings.

Raise `ValueError` when row lengths differ or any character is not `.` or `#`. Leave `plan` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```text
. # #
. # .
# # .
```

The two open cells on the left share a side, so they are one wing. The two open cells on the right share a side, so they are another wing. The middle column is a wall. The result is 2, not 4.

```text
. #
# .
```

The open cells meet only at a corner. The result is 2, not 1.

```text
. # .
# . #
. # .
```

Five open cells. Each pair that looks close meets only at a corner. The result is 5, not 1.

```python
count_open_wings([".##", ".#.", "##."]) == 2
count_open_wings([".#", "#."]) == 2
count_open_wings([".#.", "#.#", ".#."]) == 5
count_open_wings(["..."]) == 1
count_open_wings(["....", "...."]) == 1
count_open_wings(["###"]) == 0
count_open_wings(["#"]) == 0
count_open_wings([]) == 0
count_open_wings(["", ""]) == 0
count_open_wings(["."]) == 1
```

`["..."]` is one row of open floor, one wing. Two full rows of open floor are still one wing, because each cell can step to a neighbor. `["", ""]` has two rows and no cells, so it has no wings.

After `count_open_wings([".#", "#."])` the plan is still `[".#", "#."]`.

`["..", "."]` raises because the rows have different lengths. `[".x"]` raises because `x` is not a cell.

## Constraints

- `0 <= rows, cols <= 500`
- Aim for O(rows * cols) time. Visit each cell once.

## In the interview

The floor plan is one long, winding corridor. How deep could your traversal get? Explain how you would keep it working if the language limits recursion depth.

Edit `solution.py` or `solution.js`.

```bash
uv run dojo test 54
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
