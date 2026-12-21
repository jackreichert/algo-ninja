export function squareSums(n) {
  // Each total remembers the fewest squares that build it, not the greedy largest.
  if (n === 0) return 0;
  const best = new Array(n + 1).fill(0);
  for (let total = 1; total <= n; total += 1) {
    best[total] = total;
    for (let root = 1; root * root <= total; root += 1) {
      const take = best[total - root * root] + 1;
      if (take < best[total]) best[total] = take;
    }
  }
  return best[n];
}
