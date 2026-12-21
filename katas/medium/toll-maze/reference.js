export function tollMaze(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const unseen = rows * cols + 1;
  const dist = Array.from({ length: rows }, () => Array(cols).fill(unseen));
  dist[0][0] = grid[0][0];
  const queue = [[0, 0]];
  let head = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (head < queue.length) {
    const [row, col] = queue[head];
    head += 1;
    for (const [dr, dc] of dirs) {
      const nr = row + dr;
      const nc = col + dc;
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
      const cost = dist[row][col] + grid[nr][nc];
      if (cost < dist[nr][nc]) {
        dist[nr][nc] = cost;
        if (grid[nr][nc] === 0) queue.splice(head, 0, [nr, nc]);
        else queue.push([nr, nc]);
      }
    }
  }
  return dist[rows - 1][cols - 1];
}
