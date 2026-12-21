export function weaveText(left, right, text) {
  // Take the next letter from left or from right, and nowhere else.
  if (left.length + right.length !== text.length) return false;
  const rows = left.length;
  const cols = right.length;
  const ok = new Array(cols + 1).fill(false);
  ok[0] = true;
  for (let col = 1; col <= cols; col += 1) {
    ok[col] = ok[col - 1] && right[col - 1] === text[col - 1];
  }
  for (let row = 1; row <= rows; row += 1) {
    ok[0] = ok[0] && left[row - 1] === text[row - 1];
    for (let col = 1; col <= cols; col += 1) {
      const takeLeft = ok[col] && left[row - 1] === text[row + col - 1];
      const takeRight = ok[col - 1] && right[col - 1] === text[row + col - 1];
      ok[col] = takeLeft || takeRight;
    }
  }
  return ok[cols];
}
