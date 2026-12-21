def fee_stretch(prices: list[int], fee: int) -> int:
    # Cash has no share. Hold owns one. The fee is paid once, on the sale.
    if not prices:
        return 0
    cash = 0
    hold = -prices[0]
    for price in prices[1:]:
        cash = max(cash, hold + price - fee)
        hold = max(hold, cash - price)
    return cash
