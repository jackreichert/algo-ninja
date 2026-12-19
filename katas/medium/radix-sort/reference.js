export function radixSort(values) {
  if (values.some((value) => value < 0)) {
    throw new Error("values must be non-negative");
  }
  if (values.length === 0) {
    return [];
  }
  let ordered = values.slice();
  let place = 1;
  let peak = ordered[0];
  for (const value of ordered) {
    if (value > peak) {
      peak = value;
    }
  }
  while (place <= peak) {
    ordered = countDigit(ordered, place);
    place *= 10;
  }
  return ordered;
}

function countDigit(values, place) {
  const counts = new Array(10).fill(0);
  for (const value of values) {
    counts[Math.floor(value / place) % 10] += 1;
  }
  for (let index = 1; index < 10; index += 1) {
    counts[index] += counts[index - 1];
  }
  const ordered = new Array(values.length).fill(0);
  // Fill from the right so an earlier digit's order survives.
  for (let index = values.length - 1; index >= 0; index -= 1) {
    const value = values[index];
    const digit = Math.floor(value / place) % 10;
    counts[digit] -= 1;
    ordered[counts[digit]] = value;
  }
  return ordered;
}
