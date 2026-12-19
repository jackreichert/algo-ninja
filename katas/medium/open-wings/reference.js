export function countOpenWings(plan) {
  if (plan.length === 0) {
    return 0;
  }
  const rows = plan.length;
  const cols = plan[0].length;
  for (const row of plan) {
    if (row.length !== cols) {
      throw new Error("ragged plan");
    }
    for (const cell of row) {
      if (cell !== "." && cell !== "#") {
        throw new Error("bad cell");
      }
    }
  }
  const seen = Array.from({ length: rows }, () => Array(cols).fill(false));
  let wings = 0;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (plan[row][col] !== "." || seen[row][col]) {
        continue;
      }
      wings += 1;
      const stack = [[row, col]];
      seen[row][col] = true;
      while (stack.length > 0) {
        const [y, x] = stack.pop();
        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ny = y + dy;
          const nx = x + dx;
          if (!(ny >= 0 && ny < rows && nx >= 0 && nx < cols)) {
            continue;
          }
          if (seen[ny][nx] || plan[ny][nx] !== ".") {
            continue;
          }
          seen[ny][nx] = true;
          stack.push([ny, nx]);
        }
      }
    }
  }
  return wings;
}
