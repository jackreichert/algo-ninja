export function strongCircles(towns, roads) {
  if (!Number.isInteger(towns) || towns < 1) {
    throw new Error("towns must be at least 1");
  }
  const forward = Array.from({ length: towns }, () => []);
  const backward = Array.from({ length: towns }, () => []);
  for (const road of roads) {
    if (!Array.isArray(road) || road.length !== 2 || road.some((value) => !Number.isInteger(value))) {
      throw new Error("a road needs two towns");
    }
    const [src, dst] = road;
    if (src < 0 || dst < 0 || src >= towns || dst >= towns) {
      throw new Error("town out of range");
    }
    forward[src].push(dst);
    backward[dst].push(src);
  }
  const order = [];
  let seen = Array(towns).fill(false);
  function finish(town) {
    seen[town] = true;
    for (const nxt of forward[town]) {
      if (!seen[nxt]) {
        finish(nxt);
      }
    }
    order.push(town);
  }
  for (let town = 0; town < towns; town += 1) {
    if (!seen[town]) {
      finish(town);
    }
  }
  seen = Array(towns).fill(false);
  const circles = [];
  function collect(town, circle) {
    seen[town] = true;
    circle.push(town);
    for (const nxt of backward[town]) {
      if (!seen[nxt]) {
        collect(nxt, circle);
      }
    }
  }
  for (let index = order.length - 1; index >= 0; index -= 1) {
    const town = order[index];
    if (seen[town]) {
      continue;
    }
    const circle = [];
    collect(town, circle);
    circle.sort((left, right) => left - right);
    circles.push(circle);
  }
  // Finish order is an artifact of the walk. Sort the circles by their smallest town.
  circles.sort((left, right) => left[0] - right[0]);
  return circles;
}
