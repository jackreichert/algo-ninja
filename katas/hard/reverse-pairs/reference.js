export function reversePairs(values) {
  // Count across sorted halves, then merge them.
  const arr = values.slice();

  function merge(lo, mid, hi) {
    const merged = [];
    let i = lo;
    let j = mid;
    while (i < mid && j < hi) {
      if (arr[i] <= arr[j]) {
        merged.push(arr[i]);
        i += 1;
      } else {
        merged.push(arr[j]);
        j += 1;
      }
    }
    while (i < mid) {
      merged.push(arr[i]);
      i += 1;
    }
    while (j < hi) {
      merged.push(arr[j]);
      j += 1;
    }
    for (let k = 0; k < merged.length; k += 1) arr[lo + k] = merged[k];
  }

  function sort(lo, hi) {
    if (hi - lo <= 1) return 0;
    const mid = Math.floor((lo + hi) / 2);
    let count = sort(lo, mid) + sort(mid, hi);
    let right = mid;
    for (let left = lo; left < mid; left += 1) {
      while (right < hi && arr[left] > 2 * arr[right]) right += 1;
      count += right - mid;
    }
    merge(lo, mid, hi);
    return count;
  }

  return sort(0, arr.length);
}
