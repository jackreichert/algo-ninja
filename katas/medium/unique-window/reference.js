export function longestUniqueSpan(log) {
  const last = new Map();
  let start = 0;
  let best = 0;
  let index = 0;
  for (const char of log) {
    const previous = last.has(char) ? last.get(char) : null;
    // start is inside the window, so a repeat there moves the window past it.
    if (previous !== null && previous >= start) {
      start = previous + 1;
    }
    last.set(char, index);
    best = Math.max(best, index - start + 1);
    index += 1;
  }
  return best;
}
