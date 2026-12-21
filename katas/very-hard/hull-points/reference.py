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
