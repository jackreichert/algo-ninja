export function bestStretch(values) {
  if (values.length === 0) {
    throw new Error("values must be non-empty");
  }
  let best = values[0];
  let running = values[0];
  for (let index = 1; index < values.length; index++) {
    const value = values[index];
    running = Math.max(value, running + value);
    best = Math.max(best, running);
  }
  return best;
}
