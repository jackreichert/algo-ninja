# Walkthrough: Two oceans

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: cells that can send water to both oceans, sorted by row then column.

### Gotchas

- Walking only to a strictly lower neighbor misses a flat crossing. Equal height is allowed.
- Starting the flood downhill, instead of uphill from the oceans, marks the wrong set. Reverse flow climbs.

## 2. The solutions

### Slow version

From each cell, search downhill and see if you touch a Pacific border and an Atlantic border. That repeats shared slopes.

### Insight

Mark every Pacific border cell and walk to neighbors that are equal or higher. Those cells can flow back to the Pacific. Do the same from the Atlantic borders. A cell in both sets is an answer. Sort.

### Walk the top-right cell

- It is on the top edge, so the Pacific flood starts there.
- It is on the right edge, so the Atlantic flood starts there too.
- No step is required. It is in the intersection.
- Inland `[2, 2]` is collected only because both floods can climb to it.

### Cost

Each cell is entered a constant number of times across the two floods. The sort is extra and small.

## 3. The code

```python
def two_oceans(heights: list[list[int]]) -> list[list[int]]:
    if not heights or not heights[0]:
        return []
    rows = len(heights)
    cols = len(heights[0])

    def reach(starts: list[tuple[int, int]]) -> set[tuple[int, int]]:
        seen = set(starts)
        stack = list(starts)
        while stack:
            row, col = stack.pop()
            for d_row, d_col in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nxt_row = row + d_row
                nxt_col = col + d_col
                if not (0 <= nxt_row < rows and 0 <= nxt_col < cols):
                    continue
                if (nxt_row, nxt_col) in seen:
                    continue
                if heights[nxt_row][nxt_col] < heights[row][col]:
                    continue
                seen.add((nxt_row, nxt_col))
                stack.append((nxt_row, nxt_col))
        return seen

    pacific: list[tuple[int, int]] = []
    atlantic: list[tuple[int, int]] = []
    for row in range(rows):
        pacific.append((row, 0))
        atlantic.append((row, cols - 1))
    for col in range(cols):
        pacific.append((0, col))
        atlantic.append((rows - 1, col))
    both = reach(pacific) & reach(atlantic)
    return sorted([row, col] for row, col in both)
```

## Follow-ups

What changes if water may flow only to a strictly lower neighbor?

How would you return the two drain paths, not only the cells that have them?
