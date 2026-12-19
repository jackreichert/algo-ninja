export function risingRun(values) {
  const tails = [];
  for (const value of values) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < value) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    // lo is the first tail that is not strictly below value. Replace it so the run stays strict.
    if (lo === tails.length) {
      tails.push(value);
    } else {
      tails[lo] = value;
    }
  }
  return tails.length;
}
