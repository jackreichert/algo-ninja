export function cherryRun(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const unreachable = -1;
  let best = Array.from({ length: cols }, () => Array(cols).fill(unreachable));
  if (cols === 1) {
    best[0][0] = grid[0][0];
  } else {
    best[0][cols - 1] = grid[0][0] + grid[0][cols - 1];
  }
  for (let row = 1; row < rows; row += 1) {
    const next = Array.from({ length: cols }, () => Array(cols).fill(unreachable));
    for (let left = 0; left < cols; left += 1) {
      for (let right = 0; right < cols; right += 1) {
        const gathered = best[left][right];
        if (gathered < 0) {
          continue;
        }
        for (const dLeft of [-1, 0, 1]) {
          for (const dRight of [-1, 0, 1]) {
            const nextLeft = left + dLeft;
            const nextRight = right + dRight;
            if (nextLeft < 0 || nextRight < 0 || nextLeft >= cols || nextRight >= cols) {
              continue;
            }
            let gained = grid[row][nextLeft];
            if (nextLeft !== nextRight) {
              gained += grid[row][nextRight];
            }
            next[nextLeft][nextRight] = Math.max(next[nextLeft][nextRight], gathered + gained);
          }
        }
      }
    }
    best = next;
  }
  return Math.max(...best.map((line) => Math.max(...line)));
}
