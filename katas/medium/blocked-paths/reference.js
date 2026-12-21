export function blockedPaths(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) {
    return 0;
  }
  const ways = Array.from({ length: rows }, () => Array(cols).fill(0));
  ways[0][0] = 1;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (row === 0 && col === 0) {
        continue;
      }
      if (grid[row][col] === 1) {
        continue;
      }
      if (row) {
        ways[row][col] += ways[row - 1][col];
      }
      if (col) {
        ways[row][col] += ways[row][col - 1];
      }
    }
  }
  return ways[rows - 1][cols - 1];
}
