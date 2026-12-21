export function dungeonPath(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const need = Array.from({ length: rows }, () => Array(cols).fill(1));
  for (let row = rows - 1; row >= 0; row -= 1) {
    for (let col = cols - 1; col >= 0; col -= 1) {
      let onward;
      if (row === rows - 1 && col === cols - 1) {
        onward = 1;
      } else if (row === rows - 1) {
        onward = need[row][col + 1];
      } else if (col === cols - 1) {
        onward = need[row + 1][col];
      } else {
        onward = Math.min(need[row + 1][col], need[row][col + 1]);
      }
      const health = onward - grid[row][col];
      need[row][col] = health > 1 ? health : 1;
    }
  }
  return need[0][0];
}
