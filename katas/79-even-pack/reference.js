export function evenPack(weights) {
  if (weights.some((weight) => weight < 0)) {
    throw new Error("negative");
  }
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  if (total % 2 === 1) {
    return false;
  }
  const target = total / 2;
  let possible = new Set([0]);
  for (const weight of weights) {
    const next = new Set(possible);
    for (const item of possible) {
      if (item + weight <= target) {
        next.add(item + weight);
      }
    }
    // The next set is built from the old one, so this weight is added at most once.
    possible = next;
  }
  return possible.has(target);
}
