export function hullPoints(points) {
  // A non-positive cross product is a right turn or a straight midpoint.
  const seen = new Set();
  const unique = [];
  for (const point of points) {
    const key = point[0] + "," + point[1];
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push([point[0], point[1]]);
  }
  unique.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  function cross(origin, a, b) {
    // A JavaScript number rounds this product, so a shallow corner looks straight.
    const ax = BigInt(a[0]) - BigInt(origin[0]);
    const ay = BigInt(a[1]) - BigInt(origin[1]);
    const bx = BigInt(b[0]) - BigInt(origin[0]);
    const by = BigInt(b[1]) - BigInt(origin[1]);
    const value = ax * by - ay * bx;
    if (value > 0n) return 1;
    if (value < 0n) return -1;
    return 0;
  }

  if (unique.length <= 1) return unique.map((point) => point.slice());
  const lower = [];
  for (const point of unique) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], point) <= 0) {
      lower.pop();
    }
    lower.push(point);
  }
  const upper = [];
  for (let i = unique.length - 1; i >= 0; i -= 1) {
    const point = unique[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], point) <= 0) {
      upper.pop();
    }
    upper.push(point);
  }
  const hull = lower.slice(0, -1).concat(upper.slice(0, -1));
  let start = 0;
  for (let i = 1; i < hull.length; i += 1) {
    const y = hull[i][1];
    const x = hull[i][0];
    if (y < hull[start][1] || (y === hull[start][1] && x < hull[start][0])) start = i;
  }
  return hull.slice(start).concat(hull.slice(0, start));
}
