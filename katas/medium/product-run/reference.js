export function productRun(values) {
  // The low product is kept because the next negative can flip it.
  let best = values[0];
  let low = values[0];
  let high = values[0];
  for (let index = 1; index < values.length; index += 1) {
    const value = values[index];
    const choices = [value, high * value, low * value];
    high = Math.max(...choices);
    low = Math.min(...choices);
    best = Math.max(best, high);
  }
  return best;
}
