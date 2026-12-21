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
