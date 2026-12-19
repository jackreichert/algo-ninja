export function letterPath(board, word) {
  const letters = [...word];
  if (board.length === 0 || board[0].length === 0) {
    return letters.length === 0;
  }
  const width = board[0].length;
  if (board.some((row) => row.length !== width)) {
    throw new Error("ragged");
  }
  for (const row of board) {
    for (const cell of row) {
      if ([...cell].length !== 1) {
        throw new Error("cell");
      }
    }
  }
  if (letters.length === 0) {
    return true;
  }
  const used = board.map((row) => row.map(() => false));
  function walk(row, col, index) {
    if (index === letters.length) {
      return true;
    }
    if (row < 0 || col < 0 || row >= board.length || col >= width) {
      return false;
    }
    if (used[row][col] || board[row][col] !== letters[index]) {
      return false;
    }
    used[row][col] = true;
    const found = index + 1 === letters.length
      || walk(row + 1, col, index + 1)
      || walk(row - 1, col, index + 1)
      || walk(row, col + 1, index + 1)
      || walk(row, col - 1, index + 1);
    // Undo the mark. A later start may need this cell.
    used[row][col] = false;
    return found;
  }
  for (let row = 0; row < board.length; row += 1) {
    for (let col = 0; col < width; col += 1) {
      if (walk(row, col, 0)) {
        return true;
      }
    }
  }
  return false;
}
