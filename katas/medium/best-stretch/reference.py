def best_stretch(values: list[int]) -> int:
    if not values:
        raise ValueError("values must be non-empty")
    best = values[0]
    running = values[0]
    for value in values[1:]:
        running = max(value, running + value)
        best = max(best, running)
    return best
