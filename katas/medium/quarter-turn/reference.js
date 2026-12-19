export function quarterTurn(grid) {
  if (grid.length === 0) {
    return [];
  }
  const size = grid.length;
  if (grid.some((row) => row.length !== size)) {
    throw new Error("not square");
  }
  // (row, col) lands at (col, size - 1 - row). Read that source for each destination.
  return Array.from({ length: size }, (_, row) =>
    Array.from({ length: size }, (_, col) => grid[size - 1 - col][row]),
  );
}
