export function zeroRows(grid) {
  // Marks come from the input. Written zeros do not mark anything new.
  const rows = grid.length;
  const cols = rows ? grid[0].length : 0;
  const markedRows = new Set();
  const markedCols = new Set();
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (grid[row][col] === 0) {
        markedRows.add(row);
        markedCols.add(col);
      }
    }
  }
  const out = [];
  for (let row = 0; row < rows; row += 1) {
    const line = [];
    for (let col = 0; col < cols; col += 1) {
      line.push(markedRows.has(row) || markedCols.has(col) ? 0 : grid[row][col]);
    }
    out.push(line);
  }
  return out;
}
