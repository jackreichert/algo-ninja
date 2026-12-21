export function balloonBurst(nums) {
  // Sentinels of 1 stand outside the row. The last balloon burst in a span scores the product.
  const scores = [1, ...nums, 1];
  const width = scores.length;
  const best = Array.from({ length: width }, () => Array(width).fill(0));
  for (let span = 2; span < width; span += 1) {
    for (let left = 0; left < width - span; left += 1) {
      const right = left + span;
      for (let burst = left + 1; burst < right; burst += 1) {
        const total = scores[left] * scores[burst] * scores[right] + best[left][burst] + best[burst][right];
        if (total > best[left][right]) {
          best[left][right] = total;
        }
      }
    }
  }
  return best[0][width - 1];
}
