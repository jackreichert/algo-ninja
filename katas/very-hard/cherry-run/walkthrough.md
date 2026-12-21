# Walkthrough: Cherry run

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

Two mistakes are easy.

Counting a shared cell twice inflates a one-column grid. Both collectors stand on the only cell, so each row counts once.

Treating the grid sum as the answer fails the field whose third row is 1, 5, 1. Those cells add to 24, and the two walks gather 20. A walk also cannot move up or stay on the same row.

## 2. The solutions

Trying every pair of walks is correct and expensive: each collector has up to three choices per row.

The faster move keeps one number per pair of columns: the most cherries that can arrive on this row with the collectors in those columns. The top row has one pair, the two corners, unless the grid has a single column. Each later row tries every prior pair and all nine steps. A step off the grid is dropped. When the next columns match, add the cell once.

On the 24-point field the winning pair never shares a cell: left takes 3, 2, 5, 2 and right takes 1, 5, 5, 1.

There are `cols * cols` pairs and nine steps, so one row costs O(cols^2) and the grid costs O(rows * cols^2) time.

## 3. The code

```python
def cherry_run(grid: list[list[int]]) -> int:
    rows = len(grid)
    cols = len(grid[0])
    unreachable = -1
    best = [[unreachable] * cols for _ in range(cols)]
    if cols == 1:
        best[0][0] = grid[0][0]
    else:
        best[0][cols - 1] = grid[0][0] + grid[0][cols - 1]
    for row in range(1, rows):
        nxt = [[unreachable] * cols for _ in range(cols)]
        for left in range(cols):
            for right in range(cols):
                gathered = best[left][right]
                if gathered < 0:
                    continue
                for d_left in (-1, 0, 1):
                    for d_right in (-1, 0, 1):
                        next_left = left + d_left
                        next_right = right + d_right
                        if next_left < 0 or next_right < 0 or next_left >= cols or next_right >= cols:
                            continue
                        gained = grid[row][next_left]
                        if next_left != next_right:
                            gained += grid[row][next_right]
                        nxt[next_left][next_right] = max(nxt[next_left][next_right], gathered + gained)
        best = nxt
    return max(cell for line in best for cell in line)
```

## Follow-ups

What changes if the collectors may pass through a cell and leave its cherries for later?

How would you recover one pair of walks, not only the total?
