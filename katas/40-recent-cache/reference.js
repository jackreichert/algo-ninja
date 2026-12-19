class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

export class RecentCache {
  constructor(capacity) {
    if (capacity < 1) {
      throw new Error("capacity must be at least 1");
    }
    this.capacity = capacity;
    this._nodes = new Map();
    this._head = new Node("", 0);
    this._tail = new Node("", 0);
    this._head.next = this._tail;
    this._tail.prev = this._head;
  }

  get(key) {
    const node = this._nodes.get(key);
    if (node === undefined) {
      return null;
    }
    this._moveFront(node);
    return node.value;
  }

  put(key, value) {
    const node = this._nodes.get(key);
    if (node !== undefined) {
      node.value = value;
      this._moveFront(node);
      return;
    }
    if (this._nodes.size === this.capacity) {
      const oldest = this._tail.prev;
      this._unlink(oldest);
      this._nodes.delete(oldest.key);
    }
    const fresh = new Node(key, value);
    this._nodes.set(key, fresh);
    this._insertFront(fresh);
  }

  _moveFront(node) {
    this._unlink(node);
    this._insertFront(node);
  }

  _unlink(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _insertFront(node) {
    const nxt = this._head.next;
    node.prev = this._head;
    node.next = nxt;
    this._head.next = node;
    nxt.prev = node;
  }
}
