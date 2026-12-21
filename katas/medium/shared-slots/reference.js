export function sharedSlots(left, right) {
  // Closed overlap: a shared endpoint is a one-point intersection.
  let i = 0;
  let j = 0;
  const out = [];
  while (i < left.length && j < right.length) {
    const start = Math.max(left[i][0], right[j][0]);
    const end = Math.min(left[i][1], right[j][1]);
    if (start <= end) out.push([start, end]);
    if (left[i][1] < right[j][1]) i += 1;
    else if (right[j][1] < left[i][1]) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  return out;
}
