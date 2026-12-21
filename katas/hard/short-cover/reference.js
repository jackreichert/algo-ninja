export function shortCover(values, target) {
  let best = 0;
  let total = 0;
  let left = 0;
  for (let right = 0; right < values.length; right += 1) {
    total += values[right];
    while (total >= target && left <= right) {
      const length = right - left + 1;
      if (best === 0 || length < best) best = length;
      total -= values[left];
      left += 1;
    }
  }
  return best;
}
