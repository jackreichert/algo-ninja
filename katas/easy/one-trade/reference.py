def one_trade(prices: list[int]) -> int:
    # The cheapest earlier day is the only buy that can beat the best profit.
    if not prices:
        return 0
    best = 0
    low = prices[0]
    for price in prices[1:]:
        gain = price - low
        if gain > best:
            best = gain
        if price < low:
            low = price
    return best
