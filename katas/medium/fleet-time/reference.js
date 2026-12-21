export function fleetTime(target, position, speed) {
  const order = position.map((_, index) => index);
  order.sort((a, b) => position[b] - position[a]);
  let fleets = 0;
  let leadNum = 0n;
  let leadDen = 1n;
  const goal = BigInt(target);
  for (const index of order) {
    const gap = goal - BigInt(position[index]);
    const pace = BigInt(speed[index]);
    // A JavaScript number rounds this product, so a later car looks like it ties.
    if (fleets && gap * leadDen <= leadNum * pace) {
      continue;
    }
    fleets += 1;
    leadNum = gap;
    leadDen = pace;
  }
  return fleets;
}
