function heapPush(heap, value) {
  heap.push(value);
  let index = heap.length - 1;
  while (index > 0) {
    const parent = Math.floor((index - 1) / 2);
    if (heap[parent] <= heap[index]) {
      break;
    }
    const swapped = heap[parent];
    heap[parent] = heap[index];
    heap[index] = swapped;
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
    const left = index * 2 + 1;
    const right = left + 1;
    let smallest = index;
    if (left < heap.length && heap[left] < heap[smallest]) {
      smallest = left;
    }
    if (right < heap.length && heap[right] < heap[smallest]) {
      smallest = right;
    }
    if (smallest === index) {
      break;
    }
    const swapped = heap[smallest];
    heap[smallest] = heap[index];
    heap[index] = swapped;
    index = smallest;
  }
  return top;
}

export function kthLargest(values, k) {
  if (k < 1 || k > values.length) {
    throw new Error("k must be from 1 through the length");
  }
  const best = [];
  for (const value of values) {
    heapPush(best, value);
    if (best.length > k) {
      heapPop(best);
    }
  }
  return best[0];
}
