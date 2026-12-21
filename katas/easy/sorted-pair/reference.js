export function sortedPair(values, target) {
  // The list is already ordered, so the two ends name the pair.
  let left = 0;
  let right = values.length - 1;
  while (left < right) {
    const total = values[left] + values[right];
    if (total === target) {
      return [left, right];
    }
    if (total < target) {
      left += 1;
    } else {
      right -= 1;
    }
  }
  return null;
}
