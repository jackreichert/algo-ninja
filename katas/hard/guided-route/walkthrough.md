# Walkthrough: Guided route

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked, and the mistakes that lose the interview.

### What they are asking

Search the grid the way you search a weighted road map. Add the Manhattan distance to the heap key so the walk prefers tiles that are still close to the exit. Return the true cheapest cost.

### Gotchas

- Returning the first time a neighbor is the exit. The top path can touch the exit before the cheap path does. Return when the exit comes off the heap.
- Counting steps, as in kata 52. A digit tile costs more than one.
- An estimate that can run high. If any step cost 0, Manhattan could overstate what remains, and the first time you settle the exit could be wrong. This alphabet charges at least 1.
- Stepping back onto `S`. That step would cost nothing and would break the estimate. Leave the start behind.

## 2. The solutions

The slow version, the better idea, one example, and the cost.

### Slow version

Drop the estimate and run the cheapest-route search. The heap key is only the cost so far. That is correct on this grid. It spends time on tiles that walk away from the exit.

### Insight

The heap key is `cost so far + rows apart + columns apart`. Pop the smallest key. Skip a stale entry. When the exit comes off the heap, that cost is final, because the estimate never runs high. A step toward the exit lowers the estimate by 1, and that step costs at least 1. Walls and the start are not entered. `.` and `E` cost 1. A digit costs its face value.

### Walk `S.9` over `.2E`

The exit is one row down and two columns across, so the start's estimate is 3. Stepping right costs 1 and leaves an estimate of 2, key 3. Stepping down costs 1 and leaves an estimate of 2, key 3.

The path through `9` reaches the exit at cost 11. The path down, right, right costs 1 + 2 + 1. The exit comes off the heap at 4.

### Cost

- Time: O(c log c) with a binary heap, where c is the number of cells. The estimate can settle fewer cells than a plain toll search. The worst grid still touches every cell.
- Memory: O(c) for the best costs and the heap.

## 3. The code

Write the best version on the sheet. The lesser version is here because an interview still asks to see it.

### Best solution

```python
import heapq


def guided_route(plan: list[str]) -> int | None:
    if not plan:
        raise ValueError("empty plan")
    rows = len(plan)
    cols = len(plan[0])
    start = None
    end = None
    allowed = set(".#SE23456789")
    for row, line in enumerate(plan):
        if len(line) != cols or cols == 0:
            raise ValueError("ragged plan")
        for col, cell in enumerate(line):
            if cell not in allowed:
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

    def enter_cost(cell: str) -> int:
        if cell in ".E":
            return 1
        return int(cell)

    def remaining(row: int, col: int) -> int:
        return abs(row - end[0]) + abs(col - end[1])

    best = {start: 0}
    heap = [(remaining(start[0], start[1]), 0, start[0], start[1])]
    while heap:
        _estimate, cost, row, col = heapq.heappop(heap)
        if best.get((row, col)) != cost:
            continue
        if (row, col) == end:
            return cost
        for d_row, d_col in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nxt_row = row + d_row
            nxt_col = col + d_col
            if not (0 <= nxt_row < rows and 0 <= nxt_col < cols):
                continue
            cell = plan[nxt_row][nxt_col]
            if cell == "#" or cell == "S":
                continue
            nxt_cost = cost + enter_cost(cell)
            key = (nxt_row, nxt_col)
            if key in best and nxt_cost >= best[key]:
                continue
            best[key] = nxt_cost
            heapq.heappush(heap, (nxt_cost + remaining(nxt_row, nxt_col), nxt_cost, nxt_row, nxt_col))
    return None
```

This is the same code as `reference.py`.

### A lesser solution

The tests call `guided_route`. This copy skips the plan checks and drops the estimate. On a valid plan the cost matches. The sheet keeps the estimate.

```python
import heapq


def guided_route_slow(plan):
    rows = len(plan)
    cols = len(plan[0])
    start = None
    end = None
    for row, line in enumerate(plan):
        for col, cell in enumerate(line):
            if cell == "S":
                start = (row, col)
            elif cell == "E":
                end = (row, col)

    def enter_cost(cell):
        if cell in ".E":
            return 1
        return int(cell)

    best = {start: 0}
    heap = [(0, start[0], start[1])]
    while heap:
        cost, row, col = heapq.heappop(heap)
        if best.get((row, col)) != cost:
            continue
        if (row, col) == end:
            return cost
        for d_row, d_col in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nxt_row = row + d_row
            nxt_col = col + d_col
            if not (0 <= nxt_row < rows and 0 <= nxt_col < cols):
                continue
            cell = plan[nxt_row][nxt_col]
            if cell == "#" or cell == "S":
                continue
            nxt_cost = cost + enter_cost(cell)
            key = (nxt_row, nxt_col)
            if key in best and nxt_cost >= best[key]:
                continue
            best[key] = nxt_cost
            heapq.heappush(heap, (nxt_cost, nxt_row, nxt_col))
    return None
```

## Follow-ups

- Return the tiles on the walk, not only the cost.
- A digit below 1 would make Manhattan too high. Change the estimate, or drop it and run the plain toll search.
- Equal tile costs do not need the estimate. Kata 52 is the unweighted walk.

## Close the interview

"The heap key is the cost so far plus the Manhattan distance to the exit. Every step costs at least 1, so the estimate does not run high. I return the cost when the exit comes off the heap."

## Write the sheet

The tests already say what the function must do. The sheet should read as the sentence you say. The craft lesson is [Write the sheet](../../../lessons/write-the-sheet.md). It follows [Mithril's tutor](https://github.com/jackreichert/mithril/blob/main/skills/tutor.md) and the [readable-code theme](https://github.com/jackreichert/mithril/blob/main/Resources/Themes/03-Readable-Code.md). The moves before the code are [The drill](../../../lessons/the-drill.md).
