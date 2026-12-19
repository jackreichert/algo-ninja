function heapPush(heap, item) {
  heap.push(item);
  let index = heap.length - 1;
  while (index > 0) {
    const parent = (index - 1) >> 1;
    if (heapBefore(heap[parent], heap[index]) <= 0) {
      break;
    }
    const saved = heap[parent];
    heap[parent] = heap[index];
    heap[index] = saved;
    index = parent;
  }
}

function heapPop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) {
    return top;
  }
  heap[0] = last;
  let index = 0;
  while (true) {
    let best = index;
    const left = index * 2 + 1;
    const right = left + 1;
    if (left < heap.length && heapBefore(heap[left], heap[best]) < 0) {
      best = left;
    }
    if (right < heap.length && heapBefore(heap[right], heap[best]) < 0) {
      best = right;
    }
    if (best === index) {
      break;
    }
    const saved = heap[index];
    heap[index] = heap[best];
    heap[best] = saved;
    index = best;
  }
  return top;
}

function heapBefore(left, right) {
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) {
      return left[index] - right[index];
    }
  }
  return 0;
}

export function guidedRoute(plan) {
  if (plan.length === 0) {
    throw new Error("empty plan");
  }
  const rows = plan.length;
  const cols = plan[0].length;
  let start = null;
  let end = null;
  const allowed = ".#SE23456789";
  for (let row = 0; row < rows; row += 1) {
    const line = plan[row];
    if (line.length !== cols || cols === 0) {
      throw new Error("ragged plan");
    }
    for (let col = 0; col < cols; col += 1) {
      const cell = line[col];
      if (!allowed.includes(cell)) {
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
  function enterCost(cell) {
    if (cell === "." || cell === "E") {
      return 1;
    }
    return Number(cell);
  }
  function remaining(row, col) {
    return Math.abs(row - end[0]) + Math.abs(col - end[1]);
  }
  const best = [];
  for (let row = 0; row < rows; row += 1) {
    best.push(new Array(cols).fill(null));
  }
  best[start[0]][start[1]] = 0;
  const heap = [[remaining(start[0], start[1]), 0, start[0], start[1]]];
  while (heap.length > 0) {
    const popped = heapPop(heap);
    const cost = popped[1];
    const row = popped[2];
    const col = popped[3];
    if (best[row][col] !== cost) {
      continue;
    }
    if (row === end[0] && col === end[1]) {
      return cost;
    }
    const steps = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const step of steps) {
      const nxtRow = row + step[0];
      const nxtCol = col + step[1];
      if (!(nxtRow >= 0 && nxtRow < rows && nxtCol >= 0 && nxtCol < cols)) {
        continue;
      }
      const cell = plan[nxtRow][nxtCol];
      if (cell === "#" || cell === "S") {
        continue;
      }
      const nxtCost = cost + enterCost(cell);
      if (best[nxtRow][nxtCol] !== null && nxtCost >= best[nxtRow][nxtCol]) {
        continue;
      }
      best[nxtRow][nxtCol] = nxtCost;
      heapPush(heap, [nxtCost + remaining(nxtRow, nxtCol), nxtCost, nxtRow, nxtCol]);
    }
  }
  return null;
}
