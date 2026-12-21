# Walkthrough: Zero rows

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: a new matrix whose marked rows and columns are zero.

### Gotchas

- Writing zeros into the input, then scanning those zeros, clears rows and columns that the original grid never marked.
- Clearing a row and forgetting its column, or the other way around, leaves a nonzero in a line that should be blank.

## 2. The solutions

### Slow version

For every zero, walk its row and its column in a fresh copy. Overlapping zeros redo the same cells. That is correct.

### Insight

The set of rows that contain a zero, and the set of columns that contain a zero, are the whole decision. One pass records them. A second pass writes `0` when the row or the column is in a set, and otherwise copies the input cell.

### Walk `[[1, 1, 1], [1, 0, 1], [1, 1, 1]]`

- The only recorded row is 1 and the only recorded column is 1.
- Row 0 becomes `[1, 0, 1]`. Row 1 becomes `[0, 0, 0]`. Row 2 becomes `[1, 0, 1]`.

### Cost

One pass over the cells to mark, one pass to write. Extra memory is proportional to the rows plus the columns.

## 3. The code

```python
def zero_rows(grid: list[list[int]]) -> list[list[int]]:
    # Marks come from the input. Written zeros do not mark anything new.
    rows = len(grid)
    cols = len(grid[0]) if rows else 0
    marked_rows = set()
    marked_cols = set()
    for row in range(rows):
        for col in range(cols):
            if grid[row][col] == 0:
                marked_rows.add(row)
                marked_cols.add(col)
    out = []
    for row in range(rows):
        out.append(
            [
                0 if row in marked_rows or col in marked_cols else grid[row][col]
                for col in range(cols)
            ]
        )
    return out
```

## Follow-ups

How would you keep the marks inside the matrix itself if you were allowed to rewrite `grid`?

What should a zero in the first cell do to the rest of its row and column?
