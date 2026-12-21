def band_sum(values: list[int], target: int) -> int:
    # Prefixes that differ by the target bound one slice.
    seen = {0: 1}
    total = 0
    found = 0
    for value in values:
        total += value
        found += seen.get(total - target, 0)
        seen[total] = seen.get(total, 0) + 1
    return found
