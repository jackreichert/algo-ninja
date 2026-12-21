# Walkthrough: Hull points

Open this when you have a solution, or when you want the lesson.

## 1. The problem and the gotchas

What they asked: the corner points of the convex hull, counter-clockwise from the lowest, then leftmost, point.

### Gotchas

- Keeping a collinear midpoint puts `[1, 1]` on the diagonal hull.
- Starting at the leftmost point instead of the lowest point walks a different corner first when those points differ.

## 2. The solutions

### Slow version

Try every point as a possible corner and keep those that are not inside a triangle of others. That is correct and cubic.

### Insight

Sort by x, then y. Scan left to right and pop while the last turn is not a strict left turn. That builds the lower chain. Scan right to left the same way for the upper chain. Drop the duplicated endpoints where the chains meet. Then rotate so index 0 is the point with the smallest y, breaking ties toward the smaller x. The chain is already counter-clockwise.

### Walk `[[0, 0], [1, 1], [2, 2]]`

- The lower scan pops `[1, 1]` because the cross product is zero.
- The upper scan pops it again.
- The hull is the two endpoints, already starting at the lowest point.

### Cost

Sorting dominates. Each chain then does linear work.

## 3. The code

```python
def hull_points(points: list[list[int]]) -> list[list[int]]:
    # A non-positive cross product is a right turn or a straight midpoint.
    unique = sorted({(point[0], point[1]) for point in points})

    def cross(origin, a, b):
        return (a[0] - origin[0]) * (b[1] - origin[1]) - (a[1] - origin[1]) * (
            b[0] - origin[0]
        )

    if len(unique) <= 1:
        return [list(point) for point in unique]
    lower = []
    for point in unique:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], point) <= 0:
            lower.pop()
        lower.append(point)
    upper = []
    for point in reversed(unique):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], point) <= 0:
            upper.pop()
        upper.append(point)
    hull = lower[:-1] + upper[:-1]
    start = min(range(len(hull)), key=lambda i: (hull[i][1], hull[i][0]))
    ordered = hull[start:] + hull[:start]
    return [list(point) for point in ordered]
```

## Follow-ups

What does `hull_points([[4, 5]])` return?

On `[[0, 1], [1, 0], [2, 1], [1, 2]]`, which point is first, and why is it not `[0, 1]`?
