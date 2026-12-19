export function barSpan(heights) {
  if (heights.some((height) => height < 0)) {
    throw new Error("negative height");
  }
  const stack = [];
  let best = 0;
  const bars = heights.concat([0]);
  for (let index = 0; index < bars.length; index += 1) {
    const height = bars[index];
    while (stack.length > 0 && heights[stack[stack.length - 1]] > height) {
      // Pop on a strictly shorter bar. Equal heights stay, so they join one wider span.
      const top = stack.pop();
      const left = stack.length > 0 ? stack[stack.length - 1] : -1;
      best = Math.max(best, heights[top] * (index - left - 1));
    }
    stack.push(index);
  }
  return best;
}
