export function coveringWindow(label, need) {
  if (need === "") {
    return "";
  }
  const required = new Map();
  for (const char of need) {
    required.set(char, (required.get(char) ?? 0) + 1);
  }
  const have = new Map();
  let formed = 0;
  let best = null;
  let left = 0;
  for (let right = 0; right < label.length; right += 1) {
    const char = label[right];
    if (required.has(char)) {
      have.set(char, (have.get(char) ?? 0) + 1);
      if (have.get(char) === required.get(char)) {
        formed += 1;
      }
    }
    while (formed === required.size && left <= right) {
      const window = label.slice(left, right + 1);
      // Keep the first window of this length. A later one of equal length is not leftmost.
      if (best === null || window.length < best.length) {
        best = window;
      }
      const drop = label[left];
      if (required.has(drop)) {
        if (have.get(drop) === required.get(drop)) {
          formed -= 1;
        }
        have.set(drop, have.get(drop) - 1);
      }
      left += 1;
    }
  }
  return best === null ? "" : best;
}
