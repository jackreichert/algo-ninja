export function bridgeRoads(towns, roads) {
  const adj = Array.from({ length: towns }, () => []);
  roads.forEach(([left, right], edgeId) => {
    adj[left].push([right, edgeId]);
    adj[right].push([left, edgeId]);
  });
  const disc = Array(towns).fill(-1);
  const low = Array(towns).fill(0);
  let time = 0;
  const bridges = [];
  const dfs = (town, parentEdge) => {
    disc[town] = time;
    low[town] = time;
    time += 1;
    for (const [nxt, edgeId] of adj[town]) {
      if (edgeId === parentEdge) continue;
      if (disc[nxt] === -1) {
        dfs(nxt, edgeId);
        low[town] = Math.min(low[town], low[nxt]);
        if (low[nxt] > disc[town]) bridges.push([Math.min(town, nxt), Math.max(town, nxt)]);
      } else {
        low[town] = Math.min(low[town], disc[nxt]);
      }
    }
  };
  for (let town = 0; town < towns; town += 1) {
    if (disc[town] === -1) dfs(town, -1);
  }
  bridges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return bridges;
}
