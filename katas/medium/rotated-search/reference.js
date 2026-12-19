export function rotatedSearch(versions, target) {
  let lo = 0;
  let hi = versions.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (versions[mid] === target) {
      return mid;
    }
    // A one-index half is sorted, and the target test keeps lo inclusive.
    if (versions[lo] <= versions[mid]) {
      if (versions[lo] <= target && target < versions[mid]) {
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    } else if (versions[mid] < target && target <= versions[hi]) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return -1;
}
