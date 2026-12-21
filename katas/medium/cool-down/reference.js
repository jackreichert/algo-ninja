export function coolDown(prices) {
  // After a sale, the next day can rest but cannot buy.
  if (!prices.length) return 0;
  let hold = -prices[0];
  let sold = 0;
  let rest = 0;
  for (let index = 1; index < prices.length; index += 1) {
    const price = prices[index];
    const prevHold = hold;
    const prevSold = sold;
    const prevRest = rest;
    hold = Math.max(prevHold, prevRest - price);
    sold = prevHold + price;
    rest = Math.max(prevRest, prevSold);
  }
  return Math.max(sold, rest);
}
