export function refundRoute(towns, roads, start, end) {
  if (!Number.isInteger(towns) || towns < 1) {
    throw new Error("towns must be at least 1");
  }
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < 0 || start >= towns || end >= towns) {
    throw new Error("town out of range");
  }
  const edges = [];
  for (const road of roads) {
    if (!Array.isArray(road) || road.length !== 3 || road.some((value) => !Number.isInteger(value))) {
      throw new Error("a road needs two towns and a toll");
    }
    const [src, dst, toll] = road;
    if (src < 0 || dst < 0 || src >= towns || dst >= towns) {
      throw new Error("town out of range");
    }
    edges.push([src, dst, toll]);
  }
  const dist = Array(towns).fill(null);
  dist[start] = 0;
  for (let round = 0; round < towns - 1; round += 1) {
    let changed = false;
    for (const [src, dst, toll] of edges) {
      if (dist[src] === null) {
        continue;
      }
      const cand = dist[src] + toll;
      if (dist[dst] === null || cand < dist[dst]) {
        dist[dst] = cand;
        changed = true;
      }
    }
    if (!changed) {
      break;
    }
  }
  const infected = Array(towns).fill(false);
  for (const [src, dst, toll] of edges) {
    if (dist[src] === null) {
      continue;
    }
    const cand = dist[src] + toll;
    if (dist[dst] === null || cand < dist[dst]) {
      // A cheaper step after every town was relaxed means a negative cycle can still reach here.
      infected[dst] = true;
    }
  }
  const outgoing = Array.from({ length: towns }, () => []);
  for (const [src, dst] of edges) {
    outgoing[src].push(dst);
  }
  const stack = [];
  for (let town = 0; town < towns; town += 1) {
    if (infected[town]) {
      stack.push(town);
    }
  }
  while (stack.length > 0) {
    const town = stack.pop();
    for (const nxt of outgoing[town]) {
      if (!infected[nxt]) {
        infected[nxt] = true;
        stack.push(nxt);
      }
    }
  }
  if (infected[end] || dist[end] === null) {
    return null;
  }
  return dist[end];
}
