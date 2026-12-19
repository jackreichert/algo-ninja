export function windowPeaks(values, k) {
  if (k < 1 || k > values.length) {
    throw new Error("bad window");
  }
  const indexes = [];
  let head = 0;
  const peaks = [];
  for (let index = 0; index < values.length; index += 1) {
    const value = values[index];
    if (head < indexes.length && indexes[head] <= index - k) {
      head += 1;
    }
    while (indexes.length > head && values[indexes[indexes.length - 1]] <= value) {
      // Drop an older index that cannot be the max. A later equal value outlives it.
      indexes.pop();
    }
    indexes.push(index);
    if (index >= k - 1) {
      peaks.push(values[indexes[head]]);
    }
  }
  return peaks;
}
