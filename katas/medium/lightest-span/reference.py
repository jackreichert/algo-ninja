def lightest_span(towns: int, roads: list[list[int]]) -> int | None:
    if type(towns) is not int or towns < 1:
        raise ValueError("towns must be at least 1")
    chosen: list[tuple[int, int, int]] = []
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 3:
            raise ValueError("a road needs two towns and a weight")
        src, dst, weight = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= src < towns and 0 <= dst < towns):
            raise ValueError("town out of range")
        chosen.append((weight, min(src, dst), max(src, dst)))
    if towns == 1:
        return 0
    parent = list(range(towns))
    rank = [0] * towns

    def find(item: int) -> int:
        if parent[item] != item:
            parent[item] = find(parent[item])
        return parent[item]

    def union(left: int, right: int) -> bool:
        left = find(left)
        right = find(right)
        if left == right:
            return False
        if rank[left] < rank[right]:
            left, right = right, left
        parent[right] = left
        if rank[left] == rank[right]:
            rank[left] += 1
        return True

    total = 0
    used = 0
    for weight, src, dst in sorted(chosen):
        # The ends already share a group, so this road would close a cycle.
        if not union(src, dst):
            continue
        total += weight
        used += 1
    if used != towns - 1:
        return None
    return total
