export function filledRectangle(grid) {
  if (!grid.length || !grid[0].length) {
    return 0;
  }

  function histogram(heights) {
    // The extra 0 flushes every bar still waiting on the stack.
    const stack = [-1];
    let best = 0;
    const extended = [...heights, 0];
    for (let index = 0; index < extended.length; index += 1) {
      const height = extended[index];
      while (stack[stack.length - 1] !== -1 && heights[stack[stack.length - 1]] >= height) {
        const bar = heights[stack.pop()];
        const width = index - stack[stack.length - 1] - 1;
        const area = bar * width;
        if (area > best) {
          best = area;
        }
      }
      stack.push(index);
    }
    return best;
  }

  const cols = grid[0].length;
  const heights = Array(cols).fill(0);
  let best = 0;
  for (const row of grid) {
    for (let col = 0; col < cols; col += 1) {
      heights[col] = row[col] === "1" ? heights[col] + 1 : 0;
    }
    const area = histogram(heights);
    if (area > best) {
      best = area;
    }
  }
  return best;
}
