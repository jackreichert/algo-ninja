export function twinMedian(left, right) {
  // The cut is valid when each left edge is at most the other right edge.
  if (left.length > right.length) {
    const swap = left;
    left = right;
    right = swap;
  }
  const short = left.length;
  const long = right.length;
  const half = Math.floor((short + long + 1) / 2);
  let lo = 0;
  let hi = short;
  while (lo <= hi) {
    const take = Math.floor((lo + hi) / 2);
    const other = half - take;
    const leftLo = take ? left[take - 1] : -Infinity;
    const leftHi = take < short ? left[take] : Infinity;
    const rightLo = other ? right[other - 1] : -Infinity;
    const rightHi = other < long ? right[other] : Infinity;
    if (leftLo <= rightHi && rightLo <= leftHi) {
      if ((short + long) % 2) return Math.max(leftLo, rightLo);
      return (Math.max(leftLo, rightLo) + Math.min(leftHi, rightHi)) / 2;
    }
    if (leftLo > rightHi) hi = take - 1;
    else lo = take + 1;
  }
  throw new Error("no median");
}
