export function sharedSpan(left, right) {
  // A match extends the diagonal. A mismatch starts the span over at 0.
  const leftChars = [...left];
  const rightChars = [...right];
  if (!leftChars.length || !rightChars.length) return 0;
  let best = 0;
  let previous = new Array(rightChars.length + 1).fill(0);
  for (const char of leftChars) {
    const current = new Array(rightChars.length + 1).fill(0);
    for (let index = 0; index < rightChars.length; index += 1) {
      if (char === rightChars[index]) {
        current[index + 1] = previous[index] + 1;
        if (current[index + 1] > best) best = current[index + 1];
      }
    }
    previous = current;
  }
  return best;
}
