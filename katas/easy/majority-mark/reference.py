def majority_mark(values: list[int]) -> int:
    # A strict majority survives every cancellation.
    count = 0
    candidate = values[0]
    for value in values:
        if count == 0:
            candidate = value
        count += 1 if value == candidate else -1
    return candidate
