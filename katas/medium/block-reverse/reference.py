def block_reverse(values: list[int], k: int) -> list[int]:
    if k < 1:
        raise ValueError("k must be at least 1")
    reversed_values: list[int] = []
    for start in range(0, len(values), k):
        block = values[start : start + k]
        if len(block) == k:
            reversed_values.extend(reversed(block))
        else:
            reversed_values.extend(block)
    return reversed_values
