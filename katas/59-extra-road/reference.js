export function extraRoad(towns, roads) {
  if (towns < 1) {
    throw new Error("towns must be at least 1");
  }
  if (roads.length !== towns) {
    throw new Error("a connected web plus one extra road has one road per town");
  }
  const parent = [];
  const rank = [];
  for (let item = 0; item < towns; item += 1) {
    parent.push(item);
    rank.push(0);
  }
  function find(item) {
    while (parent[item] !== item) {
      parent[item] = parent[parent[item]];
      item = parent[item];
    }
    return item;
  }
  function union(left, right) {
    const rootLeft = find(left);
    const rootRight = find(right);
    if (rootLeft === rootRight) {
      return false;
    }
    if (rank[rootLeft] < rank[rootRight]) {
      parent[rootLeft] = rootRight;
    } else if (rank[rootRight] < rank[rootLeft]) {
      parent[rootRight] = rootLeft;
    } else {
      parent[rootRight] = rootLeft;
      rank[rootLeft] += 1;
    }
    return true;
  }
  let extra = null;
  for (const road of roads) {
    if (!Array.isArray(road) || road.length !== 2 || !Array.from(road).every(Number.isInteger)) {
      throw new Error("a road needs two towns");
    }
    const left = road[0];
    const right = road[1];
    if (!(left >= 0 && left < towns && right >= 0 && right < towns)) {
      throw new Error("town out of range");
    }
    if (!union(left, right)) {
      if (extra !== null) {
        throw new Error("more than one extra road");
      }
      extra = [left, right];
    }
  }
  if (extra === null) {
    throw new Error("no extra road");
  }
  let roots = 0;
  for (let item = 0; item < towns; item += 1) {
    if (find(item) === item) {
      roots += 1;
    }
  }
  if (roots !== 1) {
    throw new Error("towns are not one web");
  }
  return extra;
}
