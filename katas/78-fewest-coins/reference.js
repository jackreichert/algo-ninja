export function fewestCoins(amount, coins) {
  if (amount < 0 || coins.some((coin) => coin < 1)) {
    throw new Error("amount and coins must be non-negative, coins at least 1");
  }
  const impossible = amount + 1;
  const best = Array(amount + 1).fill(impossible);
  best[0] = 0;
  for (const coin of coins) {
    // Walking upward lets the same coin be used again.
    for (let value = coin; value <= amount; value++) {
      best[value] = Math.min(best[value], best[value - coin] + 1);
    }
  }
  if (best[amount] === impossible) {
    return null;
  }
  return best[amount];
}
