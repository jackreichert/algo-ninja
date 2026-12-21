def twin_median(left: list[int], right: list[int]) -> int | float:
    # The cut is valid when each left edge is at most the other right edge.
    if len(left) > len(right):
        left, right = right, left
    short, long = len(left), len(right)
    half = (short + long + 1) // 2
    lo, hi = 0, short
    while lo <= hi:
        take = (lo + hi) // 2
        other = half - take
        left_lo = left[take - 1] if take else float("-inf")
        left_hi = left[take] if take < short else float("inf")
        right_lo = right[other - 1] if other else float("-inf")
        right_hi = right[other] if other < long else float("inf")
        if left_lo <= right_hi and right_lo <= left_hi:
            if (short + long) % 2:
                return max(left_lo, right_lo)
            med = (max(left_lo, right_lo) + min(left_hi, right_hi)) / 2
            if med == int(med):
                return int(med)
            return med
        if left_lo > right_hi:
            hi = take - 1
        else:
            lo = take + 1
    raise ValueError("no median")
