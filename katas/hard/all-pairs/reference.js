export function allPairs(grid) {
  // Floyd fills every pair. null stays null until a real path appears.
  const dist = grid.map((row) => row.slice());
  const cities = dist.length;
  for (let mid = 0; mid < cities; mid += 1) {
    for (let src = 0; src < cities; src += 1) {
      const through = dist[src][mid];
      if (through === null) continue;
      for (let dst = 0; dst < cities; dst += 1) {
        const hop = dist[mid][dst];
        if (hop === null) continue;
        const cand = through + hop;
        if (dist[src][dst] === null || cand < dist[src][dst]) {
          dist[src][dst] = cand;
        }
      }
    }
  }
  return dist;
}
