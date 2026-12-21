export function rotatedMin(values) {
  let lo = 0;
  let hi = values.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (values[mid] > values[hi]) lo = mid + 1;
    else hi = mid;
  }
  return values[lo];
}
