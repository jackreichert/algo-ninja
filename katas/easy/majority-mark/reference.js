export function majorityMark(values) {
  // A strict majority survives every cancellation.
  let count = 0;
  let candidate = values[0];
  for (const value of values) {
    if (count === 0) {
      candidate = value;
    }
    count += value === candidate ? 1 : -1;
  }
  return candidate;
}
