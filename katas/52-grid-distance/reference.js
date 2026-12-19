export function gridDistance(plan) {
  if (plan.length === 0) {
    throw new Error("empty plan");
  }
  const rows = plan.length;
  const cols = plan[0].length;
  let start = null;
  let end = null;
  for (let row = 0; row < plan.length; row += 1) {
    const line = plan[row];
    if (line.length !== cols) {
      throw new Error("ragged plan");
    }
    for (let col = 0; col < line.length; col += 1) {
      const cell = line[col];
      if (!".#SE".includes(cell)) {
        throw new Error("bad cell");
      }
      if (cell === "S") {
        if (start !== null) {
          throw new Error("multiple starts");
        }
        start = [row, col];
      } else if (cell === "E") {
        if (end !== null) {
          throw new Error("multiple ends");
        }
        end = [row, col];
      }
    }
  }
  if (start === null || end === null) {
    throw new Error("missing start or end");
  }
  const seen = new Set([`${start[0]},${start[1]}`]);
  const queue = [[start[0], start[1], 0]];
  let head = 0;
  while (head < queue.length) {
    const [y, x, steps] = queue[head];
    head += 1;
    for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ny = y + dy;
      const nx = x + dx;
      if (!(ny >= 0 && ny < rows && nx >= 0 && nx < cols)) {
        continue;
      }
      const key = `${ny},${nx}`;
      if (seen.has(key) || plan[ny][nx] === "#") {
        continue;
      }
      if (ny === end[0] && nx === end[1]) {
        return steps + 1;
      }
      seen.add(key);
      queue.push([ny, nx, steps + 1]);
    }
  }
  return null;
}
