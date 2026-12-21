def fit_block(envelopes: list[list[int]]) -> int:
    ordered = sorted(envelopes, key=lambda item: (item[0], -item[1]))
    tails: list[int] = []
    for _, height in ordered:
        lo = 0
        hi = len(tails)
        while lo < hi:
            mid = (lo + hi) // 2
            if tails[mid] < height:
                lo = mid + 1
            else:
                hi = mid
        if lo == len(tails):
            tails.append(height)
        else:
            tails[lo] = height
    return len(tails)
