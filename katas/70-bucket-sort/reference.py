def bucket_sort(values: list[int]) -> list[int]:
    if any(value < 0 for value in values):
        raise ValueError("values must be non-negative")
    if not values:
        return []
    peak = max(values)
    if peak == 0:
        return [0] * len(values)
    buckets: list[list[int]] = [[] for _ in range(len(values))]
    # peak + 1 keeps the last value inside the bucket list.
    span = peak + 1
    for value in values:
        index = value * len(values) // span
        buckets[index].append(value)
    ordered: list[int] = []
    for bucket in buckets:
        ordered.extend(_insertion(bucket))
    return ordered


def _insertion(values: list[int]) -> list[int]:
    ordered = list(values)
    for index in range(1, len(ordered)):
        current = ordered[index]
        hole = index - 1
        # A strict greater-than keeps equals in the order they entered the bucket.
        while hole >= 0 and ordered[hole] > current:
            ordered[hole + 1] = ordered[hole]
            hole -= 1
        ordered[hole + 1] = current
    return ordered
