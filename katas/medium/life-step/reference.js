export function lifeStep(board) {
  // Counts come from the input. A cell just written is not a neighbor yet.
  const rows = board.length;
  const cols = rows ? board[0].length : 0;

  function alive(row, col) {
    if (row >= 0 && row < rows && col >= 0 && col < cols) return board[row][col];
    return 0;
  }

  const out = [];
  for (let row = 0; row < rows; row += 1) {
    const line = [];
    for (let col = 0; col < cols; col += 1) {
      let neighbors = 0;
      for (const dr of [-1, 0, 1]) {
        for (const dc of [-1, 0, 1]) {
          if (dr !== 0 || dc !== 0) neighbors += alive(row + dr, col + dc);
        }
      }
      if (board[row][col] === 1) line.push(neighbors === 2 || neighbors === 3 ? 1 : 0);
      else line.push(neighbors === 3 ? 1 : 0);
    }
    out.push(line);
  }
  return out;
}
