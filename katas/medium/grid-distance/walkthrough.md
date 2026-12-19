# Walkthrough: Grid distance

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

The fewest orthogonal steps from the one `S` to the one `E`. Walls block. No path returns `None`.

### Gotchas

- Using a stack. The first time you reach the exit may be a long walk.
- Marking a cell when you leave it. The same cell can sit in the queue twice.
- Stepping onto `#`, or stepping diagonally.
- Accepting two starts. The contract is one `S` and one `E`.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Try every walk. That explodes. A depth-first search can find a path and still miss the shortest one, unless you keep the best distance and allow a later visit to improve it.

### Insight

Every step costs one. A queue visits cells in order of distance. The first time you reach `E`, that distance is the answer. Mark a cell when you queue it so it is not queued again. A wall is never queued.

### Walk the plan `S.` / `.#` / `.E`

Start at `(0, 0)` with 0 steps. The right cell is open. The down cell is open. The wall at `(1, 1)` is ignored.

The exit is at `(2, 1)`. One shortest walk is down to `(1, 0)`, down to `(2, 0)`, right to `(2, 1)`. That is 3.

`S#E` queues nothing useful. The search ends and returns `None`. `SE` reaches the exit in one step.

A bad plan raises before the search: empty, ragged rows, an unknown character, or any count of `S` or `E` other than one.

### Cost

- Time: O(rows * cols).
- Memory: O(rows * cols) for the queue and the seen set.

## 3. The code

Write this version on the sheet.

### Best solution

```python
from collections import deque


def grid_distance(plan: list[str]) -> int | None:
    if not plan:
        raise ValueError("empty plan")
    rows = len(plan)
    cols = len(plan[0])
    start = None
    end = None
    for row, line in enumerate(plan):
        if len(line) != cols:
            raise ValueError("ragged plan")
        for col, cell in enumerate(line):
            if cell not in ".#SE":
                raise ValueError("bad cell")
            if cell == "S":
                if start is not None:
                    raise ValueError("multiple starts")
                start = (row, col)
            elif cell == "E":
                if end is not None:
                    raise ValueError("multiple ends")
                end = (row, col)
    if start is None or end is None:
        raise ValueError("missing start or end")
    seen = {start}
    queue = deque([(start[0], start[1], 0)])
    while queue:
        y, x, steps = queue.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny = y + dy
            nx = x + dx
            if not (0 <= ny < rows and 0 <= nx < cols):
                continue
            if (ny, nx) in seen or plan[ny][nx] == "#":
                continue
            if (ny, nx) == end:
                return steps + 1
            seen.add((ny, nx))
            queue.append((ny, nx, steps + 1))
    return None
```

This is the same code as `reference.py`.

## Follow-ups

- Each open tile has its own cost. A heap replaces the queue. That is the cheapest path, not the shortest hop count.
- You may knock down one wall. The state is the cell plus whether the wall is already used.
- Return one shortest path, not only the length. Store the previous cell as you queue.

## Close the interview

"I validate one start and one exit, then search with a queue. Equal step costs mean the first time I reach the exit is the shortest walk. I mark a cell when I queue it."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
