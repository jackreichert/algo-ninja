def counting_sort(values: list[int]) -> list[int]:
    if not values:
        return []
    low = min(values)
    high = max(values)
    counts = [0] * (high - low + 1)
    for value in values:
        counts[value - low] += 1
    for index in range(1, len(counts)):
        counts[index] += counts[index - 1]
    ordered = [0] * len(values)
    for value in reversed(values):
        slot = value - low
        counts[slot] -= 1
        ordered[counts[slot]] = value
    return ordered
