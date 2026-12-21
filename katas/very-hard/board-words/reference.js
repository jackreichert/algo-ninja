export function boardWords(board, words) {
  // A trie shares prefixes. The search puts each letter back when it retreats.
  if (!board.length || !board[0].length) return [];
  const root = {};
  for (const word of words) {
    if (word === "") continue;
    let node = root;
    for (const char of word) {
      if (!node[char]) node[char] = {};
      node = node[char];
    }
    node.$ = word;
  }
  const rows = board.length;
  const cols = board[0].length;
  const found = new Set();
  function walk(row, col, node) {
    const char = board[row][col];
    const next = node[char];
    if (!next) return;
    if (next.$ !== undefined) found.add(next.$);
    board[row][col] = "#";
    const steps = [
      [row + 1, col],
      [row - 1, col],
      [row, col + 1],
      [row, col - 1],
    ];
    for (const [nextRow, nextCol] of steps) {
      if (
        nextRow >= 0 &&
        nextCol >= 0 &&
        nextRow < rows &&
        nextCol < cols &&
        board[nextRow][nextCol] !== "#"
      ) {
        walk(nextRow, nextCol, next);
      }
    }
    board[row][col] = char;
  }
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      walk(row, col, root);
    }
  }
  return [...found].sort();
}
