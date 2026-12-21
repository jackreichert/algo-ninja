export function queenBoard(n) {
  if (n === 0) {
    return 1;
  }
  const usedCol = new Set();
  const usedDiag = new Set();
  const usedAnti = new Set();
  let count = 0;

  function place(row) {
    if (row === n) {
      count += 1;
      return;
    }
    for (let col = 0; col < n; col += 1) {
      const diag = row - col;
      const anti = row + col;
      if (usedCol.has(col) || usedDiag.has(diag) || usedAnti.has(anti)) {
        continue;
      }
      usedCol.add(col);
      usedDiag.add(diag);
      usedAnti.add(anti);
      place(row + 1);
      usedCol.delete(col);
      usedDiag.delete(diag);
      usedAnti.delete(anti);
    }
  }

  place(0);
  return count;
}
