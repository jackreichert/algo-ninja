# Walkthrough: Open wings

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Count the 4-connected components of open cells. Walls separate them. Diagonal neighbors do not connect.

### Gotchas

- Counting a diagonal neighbor. The step list has four directions, not eight.
- Marking a cell only when you pop it. A wide floor then pushes the same cell through several parents.
- Forgetting the bounds check.
- Mutating the caller's strings in place by writing into them. Strings are immutable in Python. Build a seen grid. If the plan were a list of lists, overwriting a cell would also work, and you should say that you are destroying the input.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

There is no useful slower algorithm to sketch beyond "search from every open cell." The whole task is marking a component so you do not count it again.

### Insight

Scan the grid. When you find an open cell you have not visited, you have found a new wing. Add one. Then walk every open cell you can reach from it, and mark those cells visited.

The walk can be depth-first or breadth-first. An explicit stack avoids a deep recursive call on a large open floor. Mark a cell when you push it, not when you pop it. Otherwise the same neighbor can be queued many times.

### Walk `[".##", ".#.", "##."]`

```text
.##
.#.
##.
```

- `(0, 0)` is open. Wing 1. Its only open neighbor is `(1, 0)`.
- `(1, 2)` is open. Wing 2. Its only open neighbor is `(2, 2)`.
- `(0, 1)` and `(1, 1)` are walls. They do not join the two wings.

The diagonal pair in `[".#", "#."]` is two wings, not one.

### Cost

- Time: O(rows * cols). Each cell is scanned once and pushed at most once.
- Memory: O(rows * cols) for the seen grid and the stack.

## 3. The code

Write this version on the sheet.

### Best solution

```python
def count_open_wings(plan: list[str]) -> int:
    if not plan:
        return 0
    rows = len(plan)
    cols = len(plan[0])
    for row in plan:
        if len(row) != cols:
            raise ValueError("ragged plan")
        if any(cell not in ".#" for cell in row):
            raise ValueError("bad cell")
    seen = [[False] * cols for _ in range(rows)]
    wings = 0
    for row in range(rows):
        for col in range(cols):
            if plan[row][col] != "." or seen[row][col]:
                continue
            wings += 1
            stack = [(row, col)]
            seen[row][col] = True
            while stack:
                y, x = stack.pop()
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    ny = y + dy
                    nx = x + dx
                    if not (0 <= ny < rows and 0 <= nx < cols):
                        continue
                    if seen[ny][nx] or plan[ny][nx] != ".":
                        continue
                    seen[ny][nx] = True
                    stack.append((ny, nx))
    return wings
```

This is the same code as `reference.py`.

## Follow-ups

- Return the size of the largest wing. Track the stack size, or count cells as you mark them.
- 8-connected wings. Add the four diagonal steps.
- Shortest path from a door to an exit through open cells. Breadth-first search, and the first time you reach the exit is the shortest path because every step has cost 1.

## Close the interview

"Each open cell is a node. Each orthogonal step is an edge. I count connected components. When I find an unmarked open cell I start a search, mark the whole wing, and add one."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
