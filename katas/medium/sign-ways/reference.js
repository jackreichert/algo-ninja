export function signWays(values, target) {
  // The plus group sums to half of total plus target. Each value is used once.
  let total = 0;
  for (const value of values) total += value;
  if (Math.abs(target) > total || (total + target) % 2 !== 0) return 0;
  const goal = (total + target) / 2;
  const ways = new Array(goal + 1).fill(0);
  ways[0] = 1;
  for (const value of values) {
    for (let have = goal; have >= value; have -= 1) {
      ways[have] += ways[have - value];
    }
  }
  return ways[goal];
}
