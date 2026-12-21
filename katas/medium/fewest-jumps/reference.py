def fewest_jumps(jumps: list[int]) -> int:
    # Count a leap only when the current window is exhausted.
    length = len(jumps)
    if length <= 1:
        return 0
    leaps = 0
    window_end = 0
    farthest = 0
    for index in range(length - 1):
        reach = index + jumps[index]
        if reach > farthest:
            farthest = reach
        if index == window_end:
            leaps += 1
            window_end = farthest
    return leaps
