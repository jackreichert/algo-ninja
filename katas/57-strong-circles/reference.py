def strong_circles(towns: int, roads: list[list[int]]) -> list[list[int]]:
    if type(towns) is not int or towns < 1:
        raise ValueError("towns must be at least 1")
    forward: list[list[int]] = [[] for _ in range(towns)]
    backward: list[list[int]] = [[] for _ in range(towns)]
    for road in roads:
        if not isinstance(road, (list, tuple)) or len(road) != 2:
            raise ValueError("a road needs two towns")
        src, dst = road
        if any(type(value) is not int for value in road):
            raise ValueError("road entries must be integers")
        if not (0 <= src < towns and 0 <= dst < towns):
            raise ValueError("town out of range")
        forward[src].append(dst)
        backward[dst].append(src)
    order: list[int] = []
    seen = [False] * towns

    def finish(town: int) -> None:
        seen[town] = True
        for nxt in forward[town]:
            if not seen[nxt]:
                finish(nxt)
        order.append(town)

    for town in range(towns):
        if not seen[town]:
            finish(town)
    seen = [False] * towns
    circles: list[list[int]] = []

    def collect(town: int, circle: list[int]) -> None:
        seen[town] = True
        circle.append(town)
        for nxt in backward[town]:
            if not seen[nxt]:
                collect(nxt, circle)

    for town in reversed(order):
        if seen[town]:
            continue
        circle: list[int] = []
        collect(town, circle)
        circle.sort()
        circles.append(circle)
    # Finish order is an artifact of the walk. Sort the circles by their smallest town.
    circles.sort(key=lambda circle: circle[0])
    return circles
