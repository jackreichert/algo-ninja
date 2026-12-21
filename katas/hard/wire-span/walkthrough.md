# Walkthrough: Wire span

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the minimum Manhattan cost to connect every point. One point costs 0.

### Gotchas

- Using Euclidean distance changes the prices. The contract is `|dx| + |dy|`.
- Adding a wire inside a component pays for a cycle. The span does not need it.

## 2. The solutions

### Slow version

Try every set of `n - 1` wires and keep the cheapest set that connects all points. The combinations grow quickly.

### Insight

Sort every pairwise Manhattan edge. Walk them cheap to expensive. Union-find tells you whether the two ends are already connected. Add the edge only when they are not. Stop after `n - 1` additions.

### Walk the five points

- Add 3, then 4, then 4. Four points are connected for 11.
- The next edges that stay inside that component are skipped.
- The last point joins for 9. Total 20.

### Cost

Pair generation is quadratic in the number of points. Sorting those pairs dominates.

## 3. The code

```python
def wire_span(points: list[list[int]]) -> int:
    count = len(points)
    if count <= 1:
        return 0
    edges: list[tuple[int, int, int]] = []
    for i in range(count):
        x1, y1 = points[i]
        for j in range(i + 1, count):
            x2, y2 = points[j]
            edges.append((abs(x1 - x2) + abs(y1 - y2), i, j))
    edges.sort()
    parent = list(range(count))

    def find(point: int) -> int:
        while parent[point] != point:
            parent[point] = parent[parent[point]]
            point = parent[point]
        return point

    cost = 0
    used = 0
    for dist, left, right in edges:
        root_left = find(left)
        root_right = find(right)
        if root_left == root_right:
            continue
        parent[root_right] = root_left
        cost += dist
        used += 1
        if used == count - 1:
            break
    return cost
```

## Follow-ups

What cost do you return for two points that share an x or a y?

How does the edge list change if the caller forbids one pair?
