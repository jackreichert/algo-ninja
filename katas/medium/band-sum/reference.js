export function bandSum(values, target) {
  // Prefixes that differ by the target bound one slice.
  const seen = new Map([[0, 1]]);
  let total = 0;
  let found = 0;
  for (const value of values) {
    total += value;
    found += seen.get(total - target) || 0;
    seen.set(total, (seen.get(total) || 0) + 1);
  }
  return found;
}
