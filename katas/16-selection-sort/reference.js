export function selectionSort(values) {
  const ordered = values.slice();
  for (let start = 0; start < ordered.length; start += 1) {
    let smallest = start;
    for (let index = start + 1; index < ordered.length; index += 1) {
      if (ordered[index] < ordered[smallest]) {
        smallest = index;
      }
    }
    const chosen = ordered[smallest];
    ordered[smallest] = ordered[start];
    ordered[start] = chosen;
  }
  return ordered;
}
