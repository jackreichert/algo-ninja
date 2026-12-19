export class MinHeap {
  constructor() {
    this._items = [];
  }

  push(value) {
    this._items.push(value);
    this._siftUp(this._items.length - 1);
  }

  pop() {
    if (this._items.length === 0) {
      throw new Error("empty");
    }
    const last = this._items.pop();
    if (this._items.length === 0) {
      return last;
    }
    const root = this._items[0];
    this._items[0] = last;
    this._siftDown(0);
    return root;
  }

  peek() {
    if (this._items.length === 0) {
      throw new Error("empty");
    }
    return this._items[0];
  }

  size() {
    return this._items.length;
  }

  _siftUp(index) {
    const items = this._items;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (items[parent] <= items[index]) {
        return;
      }
      [items[parent], items[index]] = [items[index], items[parent]];
      index = parent;
    }
  }

  _siftDown(index) {
    const items = this._items;
    const size = items.length;
    while (true) {
      const left = index * 2 + 1;
      const right = left + 1;
      let smallest = index;
      if (left < size && items[left] < items[smallest]) {
        smallest = left;
      }
      if (right < size && items[right] < items[smallest]) {
        smallest = right;
      }
      if (smallest === index) {
        return;
      }
      [items[index], items[smallest]] = [items[smallest], items[index]];
      index = smallest;
    }
  }
}
