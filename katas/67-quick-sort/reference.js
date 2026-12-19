export function quickSort(values) {
  const ordered = values.slice();
  quick(ordered, 0, ordered.length - 1);
  return ordered;
}

function quick(ordered, lo, hi) {
  // Each recursive call handles at most half of the remaining values.
  while (lo < hi) {
    const pivot = partition(ordered, lo, hi);
    if (pivot - lo < hi - pivot) {
      quick(ordered, lo, pivot - 1);
      lo = pivot + 1;
    } else {
      quick(ordered, pivot + 1, hi);
      hi = pivot - 1;
    }
  }
}

function partition(ordered, lo, hi) {
  const pivot = ordered[hi];
  let store = lo;
  for (let index = lo; index < hi; index += 1) {
    if (ordered[index] < pivot) {
      [ordered[store], ordered[index]] = [ordered[index], ordered[store]];
      store += 1;
    }
  }
  [ordered[store], ordered[hi]] = [ordered[hi], ordered[store]];
  return store;
}
