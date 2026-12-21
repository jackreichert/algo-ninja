export function pathCount(rows, cols) {
  const ways = Array(cols).fill(1);
  for (let row = 1; row < rows; row += 1) {
    for (let col = 1; col < cols; col += 1) {
      ways[col] += ways[col - 1];
    }
  }
  return ways[ways.length - 1];
}
