def sign_ways(values: list[int], target: int) -> int:
    # The plus group sums to half of total plus target. Each value is used once.
    total = sum(values)
    if abs(target) > total or (total + target) % 2:
        return 0
    goal = (total + target) // 2
    ways = [0] * (goal + 1)
    ways[0] = 1
    for value in values:
        for have in range(goal, value - 1, -1):
            ways[have] += ways[have - value]
    return ways[goal]
