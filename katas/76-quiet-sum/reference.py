def quiet_sum(values: list[int]) -> int:
    if any(value < 0 for value in values):
        raise ValueError("values must be non-negative")
    best_without_prev = 0
    best_with_prev = 0
    for value in values:
        best_without_prev, best_with_prev = (
            best_with_prev,
            max(best_with_prev, best_without_prev + value),
        )
    return best_with_prev
