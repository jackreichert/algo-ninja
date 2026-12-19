export class ChainMap {
  constructor() {
    this._slots = 8;
    this._size = 0;
    this._buckets = Array.from({ length: this._slots }, () => []);
  }

  put(key, value) {
    this._place(key, value);
    if (this._size * 4 > this._slots * 3) {
      this._grow();
    }
  }

  get(key) {
    for (const [stored, value] of this._buckets[this._index(key)]) {
      if (stored === key) {
        return value;
      }
    }
    throw new Error("missing");
  }

  delete(key) {
    const bucket = this._buckets[this._index(key)];
    for (let index = 0; index < bucket.length; index += 1) {
      if (bucket[index][0] === key) {
        bucket.splice(index, 1);
        this._size -= 1;
        return;
      }
    }
    throw new Error("missing");
  }

  has(key) {
    return this._buckets[this._index(key)].some(([stored]) => stored === key);
  }

  size() {
    return this._size;
  }

  _place(key, value) {
    const bucket = this._buckets[this._index(key)];
    for (let index = 0; index < bucket.length; index += 1) {
      if (bucket[index][0] === key) {
        bucket[index] = [key, value];
        return;
      }
    }
    bucket.push([key, value]);
    this._size += 1;
  }

  _grow() {
    const pairs = this._buckets.flat();
    this._slots *= 2;
    this._buckets = Array.from({ length: this._slots }, () => []);
    this._size = 0;
    for (const [key, value] of pairs) {
      this._place(key, value);
    }
  }

  _index(key) {
    let total = 0;
    for (const char of key) {
      total = (total * 33 + char.charCodeAt(0)) % this._slots;
    }
    return total;
  }
}
