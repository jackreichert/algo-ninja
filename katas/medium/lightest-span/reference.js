export function lightestSpan(towns, roads) {
  if (!Number.isInteger(towns) || towns < 1) {
    throw new Error("towns must be at least 1");
  }
  const chosen = [];
  for (const road of roads) {
    if (!Array.isArray(road) || road.length !== 3 || road.some((value) => !Number.isInteger(value))) {
      throw new Error("a road needs two towns and a weight");
    }
    const [src, dst, weight] = road;
    if (src < 0 || dst < 0 || src >= towns || dst >= towns) {
      throw new Error("town out of range");
    }
    chosen.push([weight, Math.min(src, dst), Math.max(src, dst)]);
  }
  if (towns === 1) {
    return 0;
  }
  const parent = Array.from({ length: towns }, (_, town) => town);
  const rank = Array(towns).fill(0);
  function find(item) {
    if (parent[item] !== item) {
      parent[item] = find(parent[item]);
    }
    return parent[item];
  }
  function union(left, right) {
    left = find(left);
    right = find(right);
    if (left === right) {
      return false;
    }
    if (rank[left] < rank[right]) {
      const saved = left;
      left = right;
      right = saved;
    }
    parent[right] = left;
    if (rank[left] === rank[right]) {
      rank[left] += 1;
    }
    return true;
  }
  chosen.sort((left, right) => left[0] - right[0] || left[1] - right[1] || left[2] - right[2]);
  let total = 0;
  let used = 0;
  for (const [weight, src, dst] of chosen) {
    // The ends already share a group, so this road would close a cycle.
    if (!union(src, dst)) {
      continue;
    }
    total += weight;
    used += 1;
  }
  if (used !== towns - 1) {
    return null;
  }
  return total;
}
