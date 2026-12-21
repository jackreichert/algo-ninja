export function ringStretch(values) {
  // A wrap is the total minus the weakest middle slice, never the whole list twice.
  let total = 0;
  for (const value of values) total += value;
  let best = values[0];
  let running = values[0];
  let worst = values[0];
  let runningLow = values[0];
  for (let index = 1; index < values.length; index += 1) {
    const value = values[index];
    running = Math.max(value, running + value);
    best = Math.max(best, running);
    runningLow = Math.min(value, runningLow + value);
    worst = Math.min(worst, runningLow);
  }
  if (worst === total) return best;
  return Math.max(best, total - worst);
}
