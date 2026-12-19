export function ferryLoad(weights, days) {
  if (weights.length === 0 || days < 1 || days > weights.length) {
    throw new Error("weights must be positive and days must fit the packages");
  }
  let peak = weights[0];
  let total = 0;
  for (const weight of weights) {
    if (weight < 1) {
      throw new Error("weights must be positive and days must fit the packages");
    }
    if (weight > peak) {
      peak = weight;
    }
    total += weight;
  }
  function canShip(capacity) {
    let used = 1;
    let load = 0;
    for (const weight of weights) {
      if (weight > capacity) {
        return false;
      }
      // A day that weighs exactly the capacity still fits.
      if (load + weight > capacity) {
        used += 1;
        load = 0;
      }
      load += weight;
    }
    return used <= days;
  }
  let lo = peak;
  let hi = total;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (canShip(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}
