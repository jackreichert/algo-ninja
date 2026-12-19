export class RingQueue {
  constructor(capacity) {
    if (capacity < 1) {
      throw new Error("capacity");
    }
    this._items = Array.from({ length: capacity }, () => 0);
    this._head = 0;
    this._size = 0;
    this._capacity = capacity;
  }

  enqueue(value) {
    if (this._size === this._capacity) {
      return false;
    }
    const tail = (this._head + this._size) % this._capacity;
    this._items[tail] = value;
    this._size += 1;
    return true;
  }

  dequeue() {
    if (this._size === 0) {
      throw new Error("empty");
    }
    const value = this._items[this._head];
    this._head = (this._head + 1) % this._capacity;
    this._size -= 1;
    return value;
  }

  front() {
    if (this._size === 0) {
      throw new Error("empty");
    }
    return this._items[this._head];
  }

  size() {
    return this._size;
  }

  isEmpty() {
    return this._size === 0;
  }

  isFull() {
    return this._size === this._capacity;
  }
}
