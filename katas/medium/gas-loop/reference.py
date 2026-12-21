def gas_loop(gas: list[int], cost: list[int]) -> int:
    total = 0
    tank = 0
    start = 0
    for index, (fuel, spend) in enumerate(zip(gas, cost)):
        delta = fuel - spend
        total += delta
        tank += delta
        if tank < 0:
            start = index + 1
            tank = 0
    if total < 0:
        return -1
    return start
