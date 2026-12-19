export function widestHold(heights) {
  if (heights.some((height) => height < 0)) {
    throw new Error("negative height");
  }
  let left = 0;
  let right = heights.length - 1;
  let best = 0;
  while (left < right) {
    const width = right - left;
    // The shorter end limits the hold. Move that end. The taller end can still pair with a later wall.
    if (heights[left] <= heights[right]) {
      best = Math.max(best, heights[left] * width);
      left += 1;
    } else {
      best = Math.max(best, heights[right] * width);
      right -= 1;
    }
  }
  return best;
}
