def quick_sort(values: list[int]) -> list[int]:
    ordered = list(values)
    _quick(ordered, 0, len(ordered) - 1)
    return ordered


def _quick(ordered: list[int], lo: int, hi: int) -> None:
    # Each recursive call handles at most half of the remaining values.
    while lo < hi:
        pivot = _partition(ordered, lo, hi)
        if pivot - lo < hi - pivot:
            _quick(ordered, lo, pivot - 1)
            lo = pivot + 1
        else:
            _quick(ordered, pivot + 1, hi)
            hi = pivot - 1


def _partition(ordered: list[int], lo: int, hi: int) -> int:
    pivot = ordered[hi]
    store = lo
    for index in range(lo, hi):
        if ordered[index] < pivot:
            ordered[store], ordered[index] = ordered[index], ordered[store]
            store += 1
    ordered[store], ordered[hi] = ordered[hi], ordered[store]
    return store
