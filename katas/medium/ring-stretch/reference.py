def ring_stretch(values: list[int]) -> int:
    # A wrap is the total minus the weakest middle slice, never the whole list twice.
    total = sum(values)
    best = running = values[0]
    worst = running_low = values[0]
    for value in values[1:]:
        running = max(value, running + value)
        best = max(best, running)
        running_low = min(value, running_low + value)
        worst = min(worst, running_low)
    if worst == total:
        return best
    return max(best, total - worst)
