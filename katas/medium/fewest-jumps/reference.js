export function fewestJumps(jumps) {
  // Count a leap only when the current window is exhausted.
  if (jumps.length <= 1) return 0;
  let leaps = 0;
  let windowEnd = 0;
  let farthest = 0;
  for (let index = 0; index < jumps.length - 1; index += 1) {
    const reach = index + jumps[index];
    if (reach > farthest) farthest = reach;
    if (index === windowEnd) {
      leaps += 1;
      windowEnd = farthest;
    }
  }
  return leaps;
}
