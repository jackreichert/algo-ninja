export function feeStretch(prices, fee) {
  // Cash has no share. Hold owns one. The fee is paid once, on the sale.
  if (!prices.length) return 0;
  let cash = 0;
  let hold = -prices[0];
  for (let index = 1; index < prices.length; index += 1) {
    const price = prices[index];
    cash = Math.max(cash, hold + price - fee);
    hold = Math.max(hold, cash - price);
  }
  return cash;
}
