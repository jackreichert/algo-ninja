def coin_ways(coins: list[int], amount: int) -> int:
    # Outer coin, inner growing amount: combinations, not permutations.
    ways = [0] * (amount + 1)
    ways[0] = 1
    for coin in coins:
        for total in range(coin, amount + 1):
            ways[total] += ways[total - coin]
    return ways[amount]
