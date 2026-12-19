export function insertionSort(values) {
  const ordered = values.slice();
  for (let index = 1; index < ordered.length; index += 1) {
    const current = ordered[index];
    let hole = index - 1;
    // A strict greater-than keeps an equal value to the left.
    while (hole >= 0 && ordered[hole] > current) {
      ordered[hole + 1] = ordered[hole];
      hole -= 1;
    }
    ordered[hole + 1] = current;
  }
  return ordered;
}
