export function moldSpread(grid) {
  if (grid.length === 0) {
    return 0;
  }
  const width = grid[0].length;
  if (grid.some((row) => row.length !== width)) {
    throw new Error("ragged");
  }
  const ripe = [];
  let fresh = 0;
  for (let row = 0; row < grid.length; row += 1) {
    for (let col = 0; col < width; col += 1) {
      const cell = grid[row][col];
      if (cell !== 0 && cell !== 1 && cell !== 2) {
        throw new Error("bad cell");
      }
      if (cell === 2) {
        ripe.push([row, col, 0]);
      } else if (cell === 1) {
        fresh += 1;
      }
    }
  }
  let head = 0;
  let minutes = 0;
  const seen = new Set(ripe.map(([row, col]) => row + "," + col));
  while (head < ripe.length && fresh > 0) {
    const [row, col, minute] = ripe[head];
    head += 1;
    minutes = minute;
    for (const [nextRow, nextCol] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
      if (nextRow < 0 || nextCol < 0 || nextRow >= grid.length || nextCol >= width) {
        continue;
      }
      const key = nextRow + "," + nextCol;
      if (seen.has(key) || grid[nextRow][nextCol] !== 1) {
        continue;
      }
      seen.add(key);
      fresh -= 1;
      ripe.push([nextRow, nextCol, minute + 1]);
      minutes = minute + 1;
    }
  }
  return fresh > 0 ? -1 : minutes;
}
