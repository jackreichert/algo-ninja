def ferry_load(weights: list[int], days: int) -> int:
    if not weights or days < 1 or days > len(weights) or any(weight < 1 for weight in weights):
        raise ValueError("weights must be positive and days must fit the packages")

    def can_ship(capacity: int) -> bool:
        used = 1
        load = 0
        for weight in weights:
            if weight > capacity:
                return False
            # A day that weighs exactly the capacity still fits.
            if load + weight > capacity:
                used += 1
                load = 0
            load += weight
        return used <= days

    lo = max(weights)
    hi = sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if can_ship(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
