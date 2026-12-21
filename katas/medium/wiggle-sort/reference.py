def wiggle_sort(values: list[int]) -> list[int]:
    # Reversed halves: small values on even seats, large values on odd seats.
    ordered = sorted(values)
    cut = (len(ordered) + 1) // 2
    small = ordered[:cut][::-1]
    large = ordered[cut:][::-1]
    out = [0] * len(ordered)
    for index, value in enumerate(small):
        out[index * 2] = value
    for index, value in enumerate(large):
        out[index * 2 + 1] = value
    return out
