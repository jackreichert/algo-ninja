export function wordBreak(text, words) {
  // A true cell means some earlier split reached this index.
  const wordSet = new Set(words);
  const reachable = new Array(text.length + 1).fill(false);
  reachable[0] = true;
  for (let end = 1; end <= text.length; end += 1) {
    for (let start = 0; start < end; start += 1) {
      if (reachable[start] && wordSet.has(text.slice(start, end))) {
        reachable[end] = true;
        break;
      }
    }
  }
  return reachable[text.length];
}
