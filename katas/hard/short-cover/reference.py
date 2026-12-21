def short_cover(values: list[int], target: int) -> int:
    best = 0
    total = 0
    left = 0
    for right, value in enumerate(values):
        total += value
        while total >= target and left <= right:
            length = right - left + 1
            if best == 0 or length < best:
                best = length
            total -= values[left]
            left += 1
    return best
