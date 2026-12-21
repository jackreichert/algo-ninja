def split_load(weights: list[int], parts: int) -> int:
    def fits(limit: int) -> bool:
        used = 1
        running = 0
        for weight in weights:
            if running + weight > limit:
                used += 1
                running = 0
            running += weight
        return used <= parts

    lo = max(weights)
    hi = sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if fits(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
