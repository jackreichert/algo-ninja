export function heapSort(values) {
  const ordered = values.slice();
  const last = ordered.length;
  for (let index = Math.floor(last / 2) - 1; index >= 0; index -= 1) {
    sift(ordered, last, index);
  }
  for (let end = last - 1; end > 0; end -= 1) {
    [ordered[0], ordered[end]] = [ordered[end], ordered[0]];
    sift(ordered, end, 0);
  }
  return ordered;
}

function sift(ordered, size, root) {
  while (true) {
    let largest = root;
    const left = 2 * root + 1;
    const right = left + 1;
    if (left < size && ordered[left] > ordered[largest]) {
      largest = left;
    }
    if (right < size && ordered[right] > ordered[largest]) {
      largest = right;
    }
    if (largest === root) {
      return;
    }
    [ordered[root], ordered[largest]] = [ordered[largest], ordered[root]];
    root = largest;
  }
}
