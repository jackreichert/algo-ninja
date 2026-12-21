export function twoOceans(heights) {
  if (!heights.length || !heights[0].length) {
    return [];
  }
  const rows = heights.length;
  const cols = heights[0].length;

  function reach(starts) {
    const seen = new Set(starts.map(([row, col]) => `${row},${col}`));
    const stack = starts.map(([row, col]) => [row, col]);
    while (stack.length) {
      const [row, col] = stack.pop();
      for (const [dRow, dCol] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nxtRow = row + dRow;
        const nxtCol = col + dCol;
        if (nxtRow < 0 || nxtCol < 0 || nxtRow >= rows || nxtCol >= cols) {
          continue;
        }
        const key = `${nxtRow},${nxtCol}`;
        if (seen.has(key)) {
          continue;
        }
        if (heights[nxtRow][nxtCol] < heights[row][col]) {
          continue;
        }
        seen.add(key);
        stack.push([nxtRow, nxtCol]);
      }
    }
    return seen;
  }

  const pacific = [];
  const atlantic = [];
  for (let row = 0; row < rows; row += 1) {
    pacific.push([row, 0]);
    atlantic.push([row, cols - 1]);
  }
  for (let col = 0; col < cols; col += 1) {
    pacific.push([0, col]);
    atlantic.push([rows - 1, col]);
  }
  const fromPacific = reach(pacific);
  const both = [];
  for (const key of reach(atlantic)) {
    if (fromPacific.has(key)) {
      const [row, col] = key.split(",").map(Number);
      both.push([row, col]);
    }
  }
  both.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return both;
}
