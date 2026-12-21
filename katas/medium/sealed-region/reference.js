export function sealedRegion(grid) {
  if (!grid.length || !grid[0].length) return grid.map((row) => row.slice());
  const rows = grid.length;
  const cols = grid[0].length;
  const out = grid.map((row) => row.slice());
  const flood = (startRow, startCol) => {
    const stack = [[startRow, startCol]];
    while (stack.length) {
      const [row, col] = stack.pop();
      if (row < 0 || col < 0 || row >= rows || col >= cols || out[row][col] !== "O") continue;
      out[row][col] = "#";
      stack.push([row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]);
    }
  };
  for (let row = 0; row < rows; row += 1) {
    flood(row, 0);
    flood(row, cols - 1);
  }
  for (let col = 0; col < cols; col += 1) {
    flood(0, col);
    flood(rows - 1, col);
  }
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (out[row][col] === "O") out[row][col] = "X";
      else if (out[row][col] === "#") out[row][col] = "O";
    }
  }
  return out;
}
