# Walkthrough: Mold spread

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Minutes until every fresh cell is ripe, or -1 if some fresh cell is sealed off. Several ripe cells start together. The grid is not changed.

### Gotchas

- Starting from one ripe cell. A fresh cell closer to another ripe cell would be counted late.
- Walking through empty cells. They are not fresh and they are not a path.
- Returning the minute of the last pop when a fresh cell remains.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Each minute, scan the whole grid and ripen neighbors of currently ripe cells. That is correct and can rescan the same empty cells many times.

### Insight

Put every ripe cell on a queue at minute 0. Spreading to a fresh neighbor is one step of breadth-first search. The minute stored with the cell is the answer when the last fresh cell is reached.

### Walk

`[[2, 1], [1, 1]]`. Minute 0 has the corner. Minute 1 ripens the two neighbors. Minute 2 ripens the far corner. Two minutes. The isolated `1` in `[[2, 1, 0], [1, 0, 1]]` is never queued, so the fresh count stays positive and the answer is -1.

### Cost

- Time: O(rows * cols). Each cell is queued once.
- Memory: O(rows * cols) for the queue and the seen set.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from collections import deque


def mold_spread(grid: list[list[int]]) -> int:
    if not grid:
        return 0
    width = len(grid[0])
    if any(len(row) != width for row in grid):
        raise ValueError("ragged")
    ripe: deque[tuple[int, int, int]] = deque()
    fresh = 0
    for row, cells in enumerate(grid):
        for col, cell in enumerate(cells):
            if cell not in (0, 1, 2):
                raise ValueError("bad cell")
            if cell == 2:
                ripe.append((row, col, 0))
            elif cell == 1:
                fresh += 1
    minutes = 0
    seen = {(row, col) for row, col, _ in ripe}
    while ripe and fresh:
        row, col, minute = ripe.popleft()
        minutes = minute
        for next_row, next_col in ((row + 1, col), (row - 1, col), (row, col + 1), (row, col - 1)):
            if not (0 <= next_row < len(grid) and 0 <= next_col < width):
                continue
            if (next_row, next_col) in seen or grid[next_row][next_col] != 1:
                continue
            seen.add((next_row, next_col))
            fresh -= 1
            ripe.append((next_row, next_col, minute + 1))
            minutes = minute + 1
    return -1 if fresh else minutes
```

This is the same code as `reference.py`.

## Follow-ups

- A ripe cell spreads only to the right and down. The queue still works. Say what the seen set is no longer protecting you from.
- Return the minute each fresh cell ripens, as a grid, with -1 where it never does.

## Close the interview

"Every ripe cell starts the walk at minute 0. A fresh neighbor joins the queue one minute later. If fresh cells remain when the queue ends, the answer is -1."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
