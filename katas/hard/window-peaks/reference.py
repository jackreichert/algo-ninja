from collections import deque


def window_peaks(values: list[int], k: int) -> list[int]:
    if k < 1 or k > len(values):
        raise ValueError("bad window")
    indexes: deque[int] = deque()
    peaks: list[int] = []
    for index, value in enumerate(values):
        if indexes and indexes[0] <= index - k:
            indexes.popleft()
        while indexes and values[indexes[-1]] <= value:
            # Drop an older index that cannot be the max. A later equal value outlives it.
            indexes.pop()
        indexes.append(index)
        if index >= k - 1:
            peaks.append(values[indexes[0]])
    return peaks
