import heapq

def merge_lanes(lanes: list[list[int]]) -> list[int]:
    heap: list[tuple[int, int, int]] = []
    for lane_index, lane in enumerate(lanes):
        if lane:
            heapq.heappush(heap, (lane[0], lane_index, 0))
    merged: list[int] = []
    while heap:
        value, lane_index, index = heapq.heappop(heap)
        merged.append(value)
        nxt = index + 1
        if nxt < len(lanes[lane_index]):
            heapq.heappush(heap, (lanes[lane_index][nxt], lane_index, nxt))
    return merged
