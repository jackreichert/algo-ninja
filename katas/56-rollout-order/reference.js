class MinHeap {
  constructor(compare) {
    this._data = [];
    this._compare = compare;
  }

  get length() {
    return this._data.length;
  }

  push(value) {
    const data = this._data;
    data.push(value);
    let index = data.length - 1;
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (this._compare(data[index], data[parent]) >= 0) {
        break;
      }
      const swap = data[index];
      data[index] = data[parent];
      data[parent] = swap;
      index = parent;
    }
  }

  pop() {
    const data = this._data;
    const top = data[0];
    const last = data.pop();
    if (data.length > 0) {
      data[0] = last;
      let index = 0;
      while (true) {
        let smallest = index;
        const left = index * 2 + 1;
        const right = left + 1;
        if (left < data.length && this._compare(data[left], data[smallest]) < 0) {
          smallest = left;
        }
        if (right < data.length && this._compare(data[right], data[smallest]) < 0) {
          smallest = right;
        }
        if (smallest === index) {
          break;
        }
        const swap = data[index];
        data[index] = data[smallest];
        data[smallest] = swap;
        index = smallest;
      }
    }
    return top;
  }
}

function compareNames(left, right) {
  // String iteration yields code points, including characters outside the BMP.
  const other = right[Symbol.iterator]();
  for (const char of left) {
    const next = other.next();
    if (next.done) {
      return 1;
    }
    if (char !== next.value) {
      return char.codePointAt(0) - next.value.codePointAt(0);
    }
  }
  return other.next().done ? 0 : -1;
}

export function rolloutOrder(features, deps) {
  if (new Set(features).size !== features.length) {
    return null;
  }
  const names = new Set(features);
  const outgoing = new Map();
  const indegree = new Map();
  for (const name of features) {
    outgoing.set(name, []);
    indegree.set(name, 0);
  }
  const seen = new Map();
  for (const [before, after] of deps) {
    if (!names.has(before) || !names.has(after) || before === after) {
      return null;
    }
    let afters = seen.get(before);
    if (afters === undefined) {
      afters = new Set();
      seen.set(before, afters);
    }
    if (afters.has(after)) {
      continue;
    }
    afters.add(after);
    outgoing.get(before).push(after);
    indegree.set(after, indegree.get(after) + 1);
  }
  const ready = new MinHeap(compareNames);
  for (const [name, degree] of indegree) {
    if (degree === 0) {
      ready.push(name);
    }
  }
  const order = [];
  while (ready.length > 0) {
    const name = ready.pop();
    order.push(name);
    for (const nxt of outgoing.get(name)) {
      const degree = indegree.get(nxt) - 1;
      indegree.set(nxt, degree);
      if (degree === 0) {
        ready.push(nxt);
      }
    }
  }
  if (order.length !== features.length) {
    return null;
  }
  return order;
}
