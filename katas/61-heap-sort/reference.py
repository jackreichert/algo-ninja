def heap_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    last = len(ordered)
    for index in range(last // 2 - 1, -1, -1):
        _sift(ordered, last, index)
    for end in range(last - 1, 0, -1):
        ordered[0], ordered[end] = ordered[end], ordered[0]
        _sift(ordered, end, 0)
    return ordered


def _sift(ordered: list[int], size: int, root: int) -> None:
    while True:
        largest = root
        left = 2 * root + 1
        right = left + 1
        if left < size and ordered[left] > ordered[largest]:
            largest = left
        if right < size and ordered[right] > ordered[largest]:
            largest = right
        if largest == root:
            return
        ordered[root], ordered[largest] = ordered[largest], ordered[root]
        root = largest
