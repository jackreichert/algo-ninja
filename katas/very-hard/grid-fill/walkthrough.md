# Walkthrough: Grid fill

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

Two mistakes show up on the sample.

Changing a clue, or writing into a cell that was not 0, breaks the contract even when the finished grid is a valid digit square.

Checking only the row accepts a digit that the column or the 3 by 3 box already holds. Erasing a failed digit is required. Leaving it in place blocks a later legal choice.

## 2. The solutions

A scan that tries every digit in every empty cell, without undoing, can paint itself into a corner.

The search tries the empty cells in reading order. A digit is legal when it is absent from the row, the column, and the box. Place it, and search the next empty cell. If that search fails, remove the digit from the cell and from the three sets, then try the next digit. The first success is the only completion.

There are 81 cells. The sets make each legality check cheap, and the clues cut the search down to the empty cells.

## 3. The code

```python
def grid_fill(board: list[list[int]]) -> list[list[int]]:
    grid = [row[:] for row in board]
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    empty: list[tuple[int, int]] = []
    for r in range(9):
        for c in range(9):
            value = grid[r][c]
            if value == 0:
                empty.append((r, c))
                continue
            rows[r].add(value)
            cols[c].add(value)
            boxes[(r // 3) * 3 + (c // 3)].add(value)

    def place(index: int) -> bool:
        if index == len(empty):
            return True
        r, c = empty[index]
        box = (r // 3) * 3 + (c // 3)
        for digit in range(1, 10):
            if digit in rows[r] or digit in cols[c] or digit in boxes[box]:
                continue
            rows[r].add(digit)
            cols[c].add(digit)
            boxes[box].add(digit)
            grid[r][c] = digit
            if place(index + 1):
                return True
            rows[r].remove(digit)
            cols[c].remove(digit)
            boxes[box].remove(digit)
            grid[r][c] = 0
        return False

    place(0)
    return grid
```

## Follow-ups

What should the function do when the clues already conflict?

How would you count the completions instead of returning the first one?
