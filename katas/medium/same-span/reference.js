export function sameSpan(text) {
  const size = text.length;
  if (size === 0) return [];
  const span = Array(size).fill(0);
  let left = 0;
  let right = 0;
  for (let index = 1; index < size; index += 1) {
    if (index < right) span[index] = Math.min(right - index, span[index - left]);
    while (index + span[index] < size && text[span[index]] === text[index + span[index]]) {
      span[index] += 1;
    }
    if (index + span[index] > right) {
      left = index;
      right = index + span[index];
    }
  }
  return span;
}
