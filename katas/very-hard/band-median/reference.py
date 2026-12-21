import heapq

def band_median(values: list[int], k: int) -> list[int]:
    low: list[int] = []
    high: list[int] = []
    delayed: dict[int, int] = {}
    low_size = 0
    high_size = 0

    def prune(heap: list[int], sign: int) -> None:
        while heap:
            value = heap[0] * sign
            if delayed.get(value, 0):
                delayed[value] -= 1
                if delayed[value] == 0:
                    del delayed[value]
                heapq.heappop(heap)
            else:
                return

    def balance() -> None:
        nonlocal low_size, high_size
        if low_size > high_size + 1:
            heapq.heappush(high, -heapq.heappop(low))
            low_size -= 1
            high_size += 1
            prune(low, -1)
        elif high_size > low_size:
            heapq.heappush(low, -heapq.heappop(high))
            high_size -= 1
            low_size += 1
            prune(high, 1)

    def add(value: int) -> None:
        nonlocal low_size, high_size
        if not low or value <= -low[0]:
            heapq.heappush(low, -value)
            low_size += 1
        else:
            heapq.heappush(high, value)
            high_size += 1
        balance()

    def remove(value: int) -> None:
        nonlocal low_size, high_size
        delayed[value] = delayed.get(value, 0) + 1
        if value <= -low[0]:
            low_size -= 1
            if value == -low[0]:
                prune(low, -1)
        else:
            high_size -= 1
            if high and value == high[0]:
                prune(high, 1)
        balance()

    medians: list[int] = []
    for index, value in enumerate(values):
        add(value)
        if index >= k:
            remove(values[index - k])
        if index >= k - 1:
            medians.append(-low[0])
    return medians
