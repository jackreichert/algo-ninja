export function bandMedian(values, k) {
  const low = [];
  const high = [];
  const delayed = new Map();
  let lowSize = 0;
  let highSize = 0;

  const pushMin = (heap, value) => {
    heap.push(value);
    let i = heap.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent] <= heap[i]) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  };
  const popMin = (heap) => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let smallest = i;
        const left = i * 2 + 1;
        const right = left + 1;
        if (left < heap.length && heap[left] < heap[smallest]) smallest = left;
        if (right < heap.length && heap[right] < heap[smallest]) smallest = right;
        if (smallest === i) break;
        [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
        i = smallest;
      }
    }
    return top;
  };
  const prune = (heap, sign) => {
    while (heap.length) {
      const value = heap[0] * sign;
      const count = delayed.get(value) || 0;
      if (!count) return;
      if (count === 1) delayed.delete(value);
      else delayed.set(value, count - 1);
      popMin(heap);
    }
  };
  const balance = () => {
    if (lowSize > highSize + 1) {
      pushMin(high, -popMin(low));
      lowSize -= 1;
      highSize += 1;
      prune(low, -1);
    } else if (highSize > lowSize) {
      pushMin(low, -popMin(high));
      highSize -= 1;
      lowSize += 1;
      prune(high, 1);
    }
  };
  const add = (value) => {
    if (!low.length || value <= -low[0]) {
      pushMin(low, -value);
      lowSize += 1;
    } else {
      pushMin(high, value);
      highSize += 1;
    }
    balance();
  };
  const remove = (value) => {
    delayed.set(value, (delayed.get(value) || 0) + 1);
    if (value <= -low[0]) {
      lowSize -= 1;
      if (value === -low[0]) prune(low, -1);
    } else {
      highSize -= 1;
      if (high.length && value === high[0]) prune(high, 1);
    }
    balance();
  };
  const medians = [];
  for (let index = 0; index < values.length; index += 1) {
    add(values[index]);
    if (index >= k) remove(values[index - k]);
    if (index >= k - 1) medians.push(-low[0]);
  }
  return medians;
}
