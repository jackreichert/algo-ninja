export function cheapPath(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const cost = Array.from({ length: rows }, () => Array(cols).fill(0));
  cost[0][0] = grid[0][0];
  for (let col = 1; col < cols; col += 1) {
    cost[0][col] = cost[0][col - 1] + grid[0][col];
  }
  for (let row = 1; row < rows; row += 1) {
    cost[row][0] = cost[row - 1][0] + grid[row][0];
    for (let col = 1; col < cols; col += 1) {
      const cheaper = cost[row - 1][col] < cost[row][col - 1] ? cost[row - 1][col] : cost[row][col - 1];
      cost[row][col] = cheaper + grid[row][col];
    }
  }
  return cost[rows - 1][cols - 1];
}
