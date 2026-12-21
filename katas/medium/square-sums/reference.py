def square_sums(n: int) -> int:
    # Each total remembers the fewest squares that build it, not the greedy largest.
    if n == 0:
        return 0
    best = [0] * (n + 1)
    for total in range(1, n + 1):
        best[total] = total
        root = 1
        while root * root <= total:
            take = best[total - root * root] + 1
            if take < best[total]:
                best[total] = take
            root += 1
    return best[n]
