# Open wings

A floor plan is a grid. Count the separate wings of open floor.

## Contract

```python
def count_open_wings(plan: list[str]) -> int:
```

```javascript
export function countOpenWings(plan) {}
```

The JavaScript sheet is `solution.js`. It uses `null` where this prompt says `None`, and it throws `Error` where this prompt says `ValueError`.

Each string is one row. Every row must have the same length.

- `.` is open floor.
- `#` is a wall.

Steps go up, down, left, and right, and only from open floor onto open floor. Diagonal steps do not connect cells.

A wing is one group of open cells that can reach each other by those steps. A single open cell is a wing. Return how many wings the plan has.

Raise `ValueError` when the rows differ in length, or when a cell is neither `.` nor `#`.

An empty plan has 0 wings. A plan with no open floor has 0 wings. That includes a plan of walls and a plan of empty rows.

Do not change `plan`.

## Examples

```text
.##
.#.
##.
```

The left column is one wing: two open cells, one above the other. The right column is a second wing. The wall in the middle keeps them apart. The result is 2.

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

```bash
uv run dojo test 54
```

`walkthrough.md` is the lesson. Open it when you have a solution, or when you want to be taught the pattern.
