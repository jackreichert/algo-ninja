export function mergeLanes(lanes) {
  const heap = [];
  const less = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (less(heap[parent], heap[i]) <= 0) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let smallest = i;
        const left = i * 2 + 1;
        const right = left + 1;
        if (left < heap.length && less(heap[left], heap[smallest]) < 0) smallest = left;
        if (right < heap.length && less(heap[right], heap[smallest]) < 0) smallest = right;
        if (smallest === i) break;
        [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
        i = smallest;
      }
    }
    return top;
  };
  lanes.forEach((lane, laneIndex) => {
    if (lane.length) push([lane[0], laneIndex, 0]);
  });
  const merged = [];
  while (heap.length) {
    const [value, laneIndex, index] = pop();
    merged.push(value);
    const next = index + 1;
    if (next < lanes[laneIndex].length) push([lanes[laneIndex][next], laneIndex, next]);
  }
  return merged;
}
