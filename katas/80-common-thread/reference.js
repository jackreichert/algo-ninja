export function commonThread(left, right) {
  const leftChars = [...left];
  const rightChars = [...right];
  const rows = leftChars.length;
  const cols = rightChars.length;
  const table = [];
  for (let row = 0; row <= rows; row += 1) {
    table.push(new Array(cols + 1).fill(0));
  }
  for (let row = 1; row <= rows; row += 1) {
    for (let col = 1; col <= cols; col += 1) {
      if (leftChars[row - 1] === rightChars[col - 1]) {
        table[row][col] = table[row - 1][col - 1] + 1;
      } else {
        table[row][col] = Math.max(table[row - 1][col], table[row][col - 1]);
      }
    }
  }
  return table[rows][cols];
}
