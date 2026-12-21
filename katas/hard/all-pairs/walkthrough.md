# Walkthrough: All pairs

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: shortest paths for every ordered pair, with `None` where no path exists.

### Gotchas

- Replacing `None` with 0 invents an edge. A real diagonal 0 is the only zero that starts in the input.
- Updating the caller's grid breaks the next middle, and it breaks the caller. Copy first.

## 2. The solutions

### Slow version

Run a one-source shortest path from each city. That is correct. With negative weights you cannot use a plain breadth-first search.

### Insight

For each middle `k`, and for each pair `(i, j)`, the candidate is `dist[i][k] + dist[k][j]` when both pieces exist. Keep it when it beats the stored path. Order the middles outside so a path can pick up earlier middles.

### Walk the sample through middle 1

- `dist[0][1]` is 3 and `dist[1][2]` is 1.
- 3 + 1 is 4, and `dist[0][2]` was `None`, so it becomes 4.

### Cost

Cubic in the number of cities. One new matrix.

## 3. The code

```python
def all_pairs(grid: list[list[int | None]]) -> list[list[int | None]]:
    # Floyd fills every pair. None stays None until a real path appears.
    dist = [[cell for cell in row] for row in grid]
    cities = len(dist)
    for mid in range(cities):
        for src in range(cities):
            through = dist[src][mid]
            if through is None:
                continue
            for dst in range(cities):
                hop = dist[mid][dst]
                if hop is None:
                    continue
                cand = through + hop
                if dist[src][dst] is None or cand < dist[src][dst]:
                    dist[src][dst] = cand
    return dist
```

## Follow-ups

What extra pass would you add if the caller wanted you to detect a negative cycle, which this kata promises not to include?

How do you recover one actual path from city 0 to city 2, not only the distance 4?
