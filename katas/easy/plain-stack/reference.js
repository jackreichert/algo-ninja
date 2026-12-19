export class PlainStack {
  constructor() {
    this._values = [];
  }

  push(value) {
    this._values.push(value);
  }

  pop() {
    if (this._values.length === 0) {
      throw new Error("empty");
    }
    // The end of the list is the top. shift() returns the oldest value.
    return this._values.pop();
  }

  top() {
    if (this._values.length === 0) {
      throw new Error("empty");
    }
    // Same end as pop. Index 0 is the bottom.
    return this._values[this._values.length - 1];
  }

  isEmpty() {
    return this._values.length === 0;
  }

  size() {
    return this._values.length;
  }
}
