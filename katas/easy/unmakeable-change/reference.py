def unmakeable_change(coins: list[int]) -> int:
    if any(coin < 1 for coin in coins):
        raise ValueError("coins must be at least 1")
    reachable = 0
    for coin in sorted(coins):
        if coin > reachable + 1:
            return reachable + 1
        reachable += coin
    return reachable + 1
