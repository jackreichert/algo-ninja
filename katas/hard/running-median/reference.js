function heapPush(heap, value) {
  heap.push(value);
  let index = heap.length - 1;
  while (index > 0) {
    const parent = (index - 1) >> 1;
    if (heap[parent] <= heap[index]) {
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
    if (left < heap.length && heap[left] < heap[best]) {
      best = left;
    }
    if (right < heap.length && heap[right] < heap[best]) {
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

export class RunningMedian {
  constructor() {
    this.low = [];
    this.high = [];
  }

  add(value) {
    // Equals stay on the low side, so an odd count reports the lower middle.
    if (this.low.length === 0 || value <= -this.low[0]) {
      heapPush(this.low, -value);
    } else {
      heapPush(this.high, value);
    }
    if (this.low.length > this.high.length + 1) {
      heapPush(this.high, -heapPop(this.low));
    } else if (this.high.length > this.low.length) {
      heapPush(this.low, -heapPop(this.high));
    }
  }

  median() {
    if (this.low.length === 0) {
      throw new Error("empty");
    }
    if (this.low.length > this.high.length) {
      return -this.low[0];
    }
    return (-this.low[0] + this.high[0]) / 2;
  }
}
