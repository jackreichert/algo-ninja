# Open wings

Count the separate wings of open floor in a rectangular floor plan.

## Contract

```python
def count_open_wings(plan: list[str]) -> int:
```

```javascript
export function countOpenWings(plan) {}
```

Each string in `plan` is a row. A `.` marks open floor and a `#` marks a wall.

Two open cells belong to the same wing exactly when a path of open cells connects them. Each step must go up, down, left or right. Diagonal contact does not count. An isolated open cell forms a wing of its own.

Return the number of wings. Return `0` for an empty plan, a plan of empty rows or a plan made entirely of walls.

Raise `ValueError` if row lengths differ or any symbol is neither `.` nor `#`. Leave `plan` unchanged.

In JavaScript, throw `Error` for `ValueError`.

## Examples

```text
.##
.#.
##.
```

The two open cells on the left form one wing and the two on the right form another. The middle column separates them, so the result is 2.

```text
.#
#.
```

The open cells meet only at a corner. The result is 2.

```python
count_open_wings([".##", ".#.", "##."]) == 2
count_open_wings([".#", "#."]) == 2
count_open_wings(["..."]) == 1
count_open_wings(["###"]) == 0
count_open_wings([]) == 0
count_open_wings(["."]) == 1
```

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
