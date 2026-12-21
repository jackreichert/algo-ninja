export function consecutiveRun(values) {
  // A run starts only where the previous integer is missing.
  const present = new Set(values);
  let best = 0;
  for (const value of present) {
    if (present.has(value - 1)) continue;
    let length = 1;
    while (present.has(value + length)) length += 1;
    if (length > best) best = length;
  }
  return best;
}
