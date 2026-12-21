export function splitLoad(weights, parts) {
  const fits = (limit) => {
    let used = 1;
    let running = 0;
    for (const weight of weights) {
      if (running + weight > limit) {
        used += 1;
        running = 0;
      }
      running += weight;
    }
    return used <= parts;
  };
  let lo = Math.max(...weights);
  let hi = weights.reduce((sum, weight) => sum + weight, 0);
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (fits(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
