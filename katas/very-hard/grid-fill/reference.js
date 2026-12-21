export function gridFill(board) {
  const grid = board.map((row) => row.slice());
  const rows = Array.from({ length: 9 }, () => new Set());
  const cols = Array.from({ length: 9 }, () => new Set());
  const boxes = Array.from({ length: 9 }, () => new Set());
  const empty = [];
  for (let r = 0; r < 9; r += 1) {
    for (let c = 0; c < 9; c += 1) {
      const value = grid[r][c];
      if (value === 0) {
        empty.push([r, c]);
        continue;
      }
      rows[r].add(value);
      cols[c].add(value);
      boxes[Math.floor(r / 3) * 3 + Math.floor(c / 3)].add(value);
    }
  }

  function place(index) {
    if (index === empty.length) {
      return true;
    }
    const [r, c] = empty[index];
    const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);
    for (let digit = 1; digit <= 9; digit += 1) {
      if (rows[r].has(digit) || cols[c].has(digit) || boxes[box].has(digit)) {
        continue;
      }
      rows[r].add(digit);
      cols[c].add(digit);
      boxes[box].add(digit);
      grid[r][c] = digit;
      if (place(index + 1)) {
        return true;
      }
      rows[r].delete(digit);
      cols[c].delete(digit);
      boxes[box].delete(digit);
      grid[r][c] = 0;
    }
    return false;
  }

  place(0);
  return grid;
}
