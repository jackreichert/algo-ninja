export function countingSort(values) {
  if (values.length === 0) {
    return [];
  }
  let low = values[0];
  let high = values[0];
  for (const value of values) {
    if (value < low) {
      low = value;
    }
    if (value > high) {
      high = value;
    }
  }
  const counts = new Array(high - low + 1).fill(0);
  for (const value of values) {
    counts[value - low] += 1;
  }
  for (let index = 1; index < counts.length; index += 1) {
    counts[index] += counts[index - 1];
  }
  const ordered = new Array(values.length).fill(0);
  for (let index = values.length - 1; index >= 0; index -= 1) {
    const value = values[index];
    const slot = value - low;
    counts[slot] -= 1;
    ordered[counts[slot]] = value;
  }
  return ordered;
}
