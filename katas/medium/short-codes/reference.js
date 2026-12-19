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

export function shortCodes(symbols) {
  if (symbols.length === 0) {
    throw new Error("empty");
  }
  const seen = new Set();
  const weights = [];
  for (const pair of symbols) {
    if (!Array.isArray(pair) || pair.length !== 2) {
      throw new Error("a symbol needs a frequency");
    }
    const [symbol, freq] = pair;
    if (typeof symbol !== "string" || seen.has(symbol)) {
      throw new Error("symbol");
    }
    if (!Number.isInteger(freq) || freq < 1) {
      throw new Error("frequency");
    }
    seen.add(symbol);
    weights.push(freq);
  }
  if (weights.length === 1) {
    return 0;
  }
  const heap = [];
  for (const weight of weights) {
    heapPush(heap, weight);
  }
  let cost = 0;
  while (heap.length > 1) {
    const left = heapPop(heap);
    const right = heapPop(heap);
    const merged = left + right;
    // The merged weight is the cost of the new parent. Each leaf pays it once per ancestor.
    cost += merged;
    heapPush(heap, merged);
  }
  return cost;
}
