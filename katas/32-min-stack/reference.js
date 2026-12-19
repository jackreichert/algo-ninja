export class MinStack {
  constructor() {
    this._items = [];
  }

  push(value) {
    const previous = this._items[this._items.length - 1];
    const runningMin = previous === undefined ? value : Math.min(value, previous.runningMin);
    this._items.push({ value, runningMin });
  }

  pop() {
    if (this._items.length === 0) {
      throw new Error("empty");
    }
    return this._items.pop().value;
  }

  top() {
    if (this._items.length === 0) {
      throw new Error("empty");
    }
    return this._items[this._items.length - 1].value;
  }

  minimum() {
    if (this._items.length === 0) {
      throw new Error("empty");
    }
    return this._items[this._items.length - 1].runningMin;
  }
}
