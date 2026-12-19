import heapq


def kth_largest(values: list[int], k: int) -> int:
    if k < 1 or k > len(values):
        raise ValueError("k must be from 1 through the length")
    best: list[int] = []
    for value in values:
        heapq.heappush(best, value)
        if len(best) > k:
            heapq.heappop(best)
    return best[0]
