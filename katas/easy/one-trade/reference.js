export function oneTrade(prices) {
  // The cheapest earlier day is the only buy that can beat the best profit.
  if (!prices.length) return 0;
  let best = 0;
  let low = prices[0];
  for (let index = 1; index < prices.length; index += 1) {
    const price = prices[index];
    const gain = price - low;
    if (gain > best) best = gain;
    if (price < low) low = price;
  }
  return best;
}
