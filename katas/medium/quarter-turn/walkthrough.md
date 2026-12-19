# Walkthrough: Quarter turn

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

A new square grid, rotated 90 degrees clockwise. Ragged and non-square grids are rejected. The input is left as it was.

### Gotchas

- Turning counter-clockwise. The first column becomes the first row only for the other direction.
- Writing into the input while reading values you still need.
- Treating a single row of several cells as legal. The grid has to be square.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Copy each cell into a new coordinate one at a time. That is the same algorithm. The slow version people say out loud is four reverses and a transpose, which is easy to get backwards.

### Insight

Clockwise sends `(row, col)` to `(col, size - 1 - row)`. Filling the destination by reading `grid[size - 1 - col][row]` is that map solved for the source.

### Walk

`[[1, 2], [3, 4]]`. Destination row 0 is source column 0 read from the bottom: 3 then 1. Destination row 1 is source column 1 read from the bottom: 4 then 2.

### Cost

- Time: O(n^2), one visit per cell.
- Memory: O(n^2) for the new grid.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def quarter_turn(grid: list[list[int]]) -> list[list[int]]:
    if not grid:
        return []
    size = len(grid)
    if any(len(row) != size for row in grid):
        raise ValueError("not square")
    # (row, col) lands at (col, size - 1 - row). Read that source for each destination.
    return [[grid[size - 1 - col][row] for col in range(size)] for row in range(size)]
```

This is the same code as `reference.py`.

## Follow-ups

- Turn in place. Rotate each layer's cycle of four cells, and stop the layer at `n // 2`.
- Turn 180 degrees. Each cell swaps with the cell opposite it through the center.

## Close the interview

"Clockwise sends a cell to (column, size - 1 - row). I build a new grid by reading that source for each destination."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
