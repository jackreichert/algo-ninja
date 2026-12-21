export function patternMatch(text, pattern) {
  // A star repeats the previous unit, including a dot. The match covers the whole text.
  const rows = text.length;
  const cols = pattern.length;
  const ok = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(false));
  ok[0][0] = true;
  for (let col = 2; col <= cols; col += 1) {
    if (pattern[col - 1] === "*") ok[0][col] = ok[0][col - 2];
  }
  for (let row = 1; row <= rows; row += 1) {
    for (let col = 1; col <= cols; col += 1) {
      const token = pattern[col - 1];
      if (token === "*" && col >= 2) {
        ok[row][col] = ok[row][col - 2];
        const unit = pattern[col - 2];
        if (unit === "." || unit === text[row - 1]) {
          ok[row][col] = ok[row][col] || ok[row - 1][col];
        }
      } else if (token === "." || token === text[row - 1]) {
        ok[row][col] = ok[row - 1][col - 1];
      }
    }
  }
  return ok[rows][cols];
}
