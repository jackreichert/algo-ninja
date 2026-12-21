export function gateTimes(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const out = grid.map((row) => row.slice());
  const queue = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (out[row][col] === 0) queue.push([row, col]);
    }
  }
  let head = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (head < queue.length) {
    const [row, col] = queue[head];
    head += 1;
    for (const [dr, dc] of dirs) {
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && out[nr][nc] === -1) {
        out[nr][nc] = out[row][col] + 1;
        queue.push([nr, nc]);
      }
    }
  }
  return out;
}
