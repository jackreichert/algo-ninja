def radix_sort(values: list[int]) -> list[int]:
    if any(value < 0 for value in values):
        raise ValueError("values must be non-negative")
    if not values:
        return []
    ordered = list(values)
    place = 1
    peak = max(ordered)
    while place <= peak:
        ordered = _count_digit(ordered, place)
        place *= 10
    return ordered


def _count_digit(values: list[int], place: int) -> list[int]:
    counts = [0] * 10
    for value in values:
        counts[(value // place) % 10] += 1
    for index in range(1, 10):
        counts[index] += counts[index - 1]
    ordered = [0] * len(values)
    # Fill from the right so an earlier digit's order survives.
    for value in reversed(values):
        digit = (value // place) % 10
        counts[digit] -= 1
        ordered[counts[digit]] = value
    return ordered
