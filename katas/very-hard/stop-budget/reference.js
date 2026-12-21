export function stopBudget(cities, flights, start, end, stops) {
  // Each round reads the previous round, so a path cannot grow extra hops.
  const dist = new Array(cities).fill(Infinity);
  dist[start] = 0;
  for (let round = 0; round < stops + 1; round += 1) {
    const next = dist.slice();
    for (const [src, dst, price] of flights) {
      if (dist[src] === Infinity) continue;
      const cand = dist[src] + price;
      if (cand < next[dst]) next[dst] = cand;
    }
    for (let index = 0; index < cities; index += 1) dist[index] = next[index];
  }
  return dist[end] === Infinity ? null : dist[end];
}
