export function bubbleSort(values) {
  const ordered = values.slice();
  for (let end = ordered.length - 1; end > 0; end -= 1) {
    let swapped = false;
    for (let index = 0; index < end; index += 1) {
      // A strict greater-than keeps equal values in their input order.
      if (ordered[index] > ordered[index + 1]) {
        const next = ordered[index + 1];
        ordered[index + 1] = ordered[index];
        ordered[index] = next;
        swapped = true;
      }
    }
    if (!swapped) {
      break;
    }
  }
  return ordered;
}
