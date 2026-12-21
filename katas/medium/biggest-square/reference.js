export function biggestSquare(grid) {
  if (!grid.length || !grid[0].length) {
    return 0;
  }
  const rows = grid.length;
  const cols = grid[0].length;
  let side = 0;
  const above = Array(cols).fill(0);
  for (let row = 0; row < rows; row += 1) {
    let corner = 0;
    for (let col = 0; col < cols; col += 1) {
      const saved = above[col];
      if (grid[row][col] === "1") {
        if (row === 0 || col === 0) {
          above[col] = 1;
        } else {
          above[col] = Math.min(above[col], above[col - 1], corner) + 1;
        }
        if (above[col] > side) {
          side = above[col];
        }
      } else {
        above[col] = 0;
      }
      corner = saved;
    }
  }
  return side * side;
}
