export function starMatch(text, pattern) {
  // A star matches any run, including empty. It is not glued to the previous letter.
  const textLen = text.length;
  const patternLen = pattern.length;
  const reach = Array.from({ length: textLen + 1 }, () => Array(patternLen + 1).fill(false));
  reach[0][0] = true;
  for (let column = 1; column <= patternLen; column += 1) {
    if (pattern[column - 1] === "*") {
      reach[0][column] = reach[0][column - 1];
    }
  }
  for (let row = 1; row <= textLen; row += 1) {
    for (let column = 1; column <= patternLen; column += 1) {
      const mark = pattern[column - 1];
      if (mark === "*") {
        reach[row][column] = reach[row][column - 1] || reach[row - 1][column];
      } else if (mark === "?" || mark === text[row - 1]) {
        reach[row][column] = reach[row - 1][column - 1];
      }
    }
  }
  return reach[textLen][patternLen];
}
