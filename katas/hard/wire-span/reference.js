export function wireSpan(points) {
  const count = points.length;
  if (count <= 1) return 0;
  const edges = [];
  for (let i = 0; i < count; i += 1) {
    for (let j = i + 1; j < count; j += 1) {
      const dist = Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);
      edges.push([dist, i, j]);
    }
  }
  edges.sort((a, b) => a[0] - b[0]);
  const parent = Array.from({ length: count }, (_, point) => point);
  const find = (point) => {
    while (parent[point] !== point) {
      parent[point] = parent[parent[point]];
      point = parent[point];
    }
    return point;
  };
  let cost = 0;
  let used = 0;
  for (const [dist, left, right] of edges) {
    const rootLeft = find(left);
    const rootRight = find(right);
    if (rootLeft === rootRight) continue;
    parent[rootRight] = rootLeft;
    cost += dist;
    used += 1;
    if (used === count - 1) break;
  }
  return cost;
}
