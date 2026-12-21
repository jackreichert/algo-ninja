export function spiralRead(grid) {
  if (!grid.length || !grid[0].length) return [];
  const out = [];
  let top = 0;
  let bottom = grid.length - 1;
  let left = 0;
  let right = grid[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let col = left; col <= right; col += 1) out.push(grid[top][col]);
    top += 1;
    for (let row = top; row <= bottom; row += 1) out.push(grid[row][right]);
    right -= 1;
    if (top <= bottom) {
      for (let col = right; col >= left; col -= 1) out.push(grid[bottom][col]);
      bottom -= 1;
    }
    if (left <= right) {
      for (let row = bottom; row >= top; row -= 1) out.push(grid[row][left]);
      left += 1;
    }
  }
  return out;
}
