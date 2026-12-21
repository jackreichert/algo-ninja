def long_rise(values: list[int]) -> int:
    # Patience tails: binary search keeps this at n log n, not a square scan.
    import bisect

    tails: list[int] = []
    for value in values:
        index = bisect.bisect_left(tails, value)
        if index == len(tails):
            tails.append(value)
        else:
            tails[index] = value
    return len(tails)
