def sum_picks(coins: list[int], target: int) -> list[list[int]]:
    ordered = sorted(coins)
    picks: list[list[int]] = []
    current: list[int] = []

    def choose(start: int, remain: int) -> None:
        if remain == 0:
            picks.append(current.copy())
            return
        for index in range(start, len(ordered)):
            coin = ordered[index]
            if coin > remain:
                break
            current.append(coin)
            choose(index, remain - coin)
            current.pop()

    choose(0, target)
    return picks
