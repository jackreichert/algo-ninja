import heapq


def min_rooms(meetings: list[tuple[int, int]]) -> int:
    for start, end in meetings:
        if end < start:
            raise ValueError("end before start")
    if not meetings:
        return 0
    ordered = sorted(meetings)
    open_ends: list[int] = []
    rooms = 0
    for start, end in ordered:
        # A meeting that ends when the next one starts has already freed the room.
        while open_ends and open_ends[0] <= start:
            heapq.heappop(open_ends)
        heapq.heappush(open_ends, end)
        rooms = max(rooms, len(open_ends))
    return rooms
