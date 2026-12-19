export function squaredSorted(values) {
  const squares = new Array(values.length).fill(0);
  let lo = 0;
  let hi = values.length - 1;
  for (let pos = values.length - 1; pos >= 0; pos -= 1) {
    if (Math.abs(values[lo]) >= Math.abs(values[hi])) {
      squares[pos] = values[lo] * values[lo];
      lo += 1;
    } else {
      squares[pos] = values[hi] * values[hi];
      hi -= 1;
    }
  }
  return squares;
}
