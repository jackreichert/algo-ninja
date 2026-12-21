export function fitBlock(envelopes) {
  const ordered = envelopes.map((item) => [item[0], item[1]]);
  ordered.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const tails = [];
  for (const pair of ordered) {
    const height = pair[1];
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (tails[mid] < height) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    if (lo === tails.length) {
      tails.push(height);
    } else {
      tails[lo] = height;
    }
  }
  return tails.length;
}
