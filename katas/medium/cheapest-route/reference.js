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

export function cheapestRoute(towns, roads, start, end) {
  if (towns < 1) {
    throw new Error("towns must be at least 1");
  }
  if (!(start >= 0 && start < towns && end >= 0 && end < towns)) {
    throw new Error("town out of range");
  }
  const graph = [];
  for (let town = 0; town < towns; town += 1) {
    graph.push([]);
  }
  for (const road of roads) {
    if (!Array.isArray(road) || road.length !== 3 || !Array.from(road).every(Number.isInteger)) {
      throw new Error("a road needs two towns and a cost");
    }
    const from = road[0];
    const to = road[1];
    const toll = road[2];
    if (!(from >= 0 && from < towns && to >= 0 && to < towns)) {
      throw new Error("town out of range");
    }
    if (toll < 0) {
      throw new Error("cost must be non-negative");
    }
    graph[from].push([to, toll]);
  }
  const best = new Array(towns).fill(null);
  best[start] = 0;
  const heap = [[0, start]];
  while (heap.length > 0) {
    const popped = heapPop(heap);
    const cost = popped[0];
    const town = popped[1];
    if (best[town] !== cost) {
      continue;
    }
    if (town === end) {
      return cost;
    }
    for (const edge of graph[town]) {
      const nxtCost = cost + edge[1];
      // A zero toll must be strictly cheaper before the town is opened again.
      if (best[edge[0]] === null || nxtCost < best[edge[0]]) {
        best[edge[0]] = nxtCost;
        heapPush(heap, [nxtCost, edge[0]]);
      }
    }
  }
  return null;
}
