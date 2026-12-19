export function unmakeableChange(coins) {
  if (coins.some((coin) => coin < 1)) {
    throw new Error("coins must be at least 1");
  }
  let reachable = 0;
  for (const coin of coins.slice().sort((a, b) => a - b)) {
    if (coin > reachable + 1) {
      return reachable + 1;
    }
    reachable += coin;
  }
  return reachable + 1;
}
