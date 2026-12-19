def extra_road(towns: int, roads: list[list[int]]) -> list[int]:
    if towns < 1:
        raise ValueError("towns must be at least 1")
    if len(roads) != towns:
        raise ValueError("a connected web plus one extra road has one road per town")
    parent = list(range(towns))
    rank = [0] * towns

    def find(item: int) -> int:
        while parent[item] != item:
            parent[item] = parent[parent[item]]
            item = parent[item]
        return item

    def union(left: int, right: int) -> bool:
        root_left = find(left)
        root_right = find(right)
        if root_left == root_right:
            return False
        if rank[root_left] < rank[root_right]:
            parent[root_left] = root_right
        elif rank[root_right] < rank[root_left]:
            parent[root_right] = root_left
        else:
            parent[root_right] = root_left
            rank[root_left] += 1
        return True

    extra: list[int] | None = None
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 2:
            raise ValueError("a road needs two towns")
        left, right = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= left < towns and 0 <= right < towns):
            raise ValueError("town out of range")
        if not union(left, right):
            if extra is not None:
                raise ValueError("more than one extra road")
            extra = [left, right]
    if extra is None:
        raise ValueError("no extra road")
    roots = sum(1 for item in range(towns) if find(item) == item)
    if roots != 1:
        raise ValueError("towns are not one web")
    return extra
