export function chainCost(dims) {
  const matrices = dims.length - 1;
  if (matrices <= 1) {
    return 0;
  }
  const cost = Array.from({ length: matrices }, () => Array(matrices).fill(0));
  for (let length = 2; length <= matrices; length += 1) {
    for (let start = 0; start <= matrices - length; start += 1) {
      const end = start + length - 1;
      let best = null;
      for (let split = start; split < end; split += 1) {
        const here = cost[start][split] + cost[split + 1][end] + dims[start] * dims[split + 1] * dims[end + 1];
        if (best === null || here < best) {
          best = here;
        }
      }
      cost[start][end] = best;
    }
  }
  return cost[0][matrices - 1];
}
