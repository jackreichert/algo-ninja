export function skyline(buildings) {
  // Apply every start and end at x before reading the live height.
  const events = [];
  for (const [left, right, height] of buildings) {
    events.push([left, 0, height]);
    events.push([right, 1, height]);
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const active = new Map([[0, 1]]);
  const heap = [0];

  function push(value) {
    heap.push(value);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent] >= heap[i]) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  }

  function pop() {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let big = i;
        const left = i * 2 + 1;
        const right = left + 1;
        if (left < heap.length && heap[left] > heap[big]) big = left;
        if (right < heap.length && heap[right] > heap[big]) big = right;
        if (big === i) break;
        [heap[i], heap[big]] = [heap[big], heap[i]];
        i = big;
      }
    }
    return top;
  }

  const out = [];
  let index = 0;
  while (index < events.length) {
    const x = events[index][0];
    while (index < events.length && events[index][0] === x) {
      const kind = events[index][1];
      const height = events[index][2];
      if (kind === 0) {
        active.set(height, (active.get(height) || 0) + 1);
        push(height);
      } else {
        active.set(height, active.get(height) - 1);
      }
      index += 1;
    }
    while (heap.length && (active.get(heap[0]) || 0) === 0) pop();
    const height = heap[0];
    if (!out.length || out[out.length - 1][1] !== height) out.push([x, height]);
  }
  return out;
}
