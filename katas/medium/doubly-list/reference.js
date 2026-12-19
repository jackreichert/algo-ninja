class Node {
  constructor(value = null) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

export class DoublyList {
  constructor() {
    this._head = new Node();
    this._tail = new Node();
    this._head.next = this._tail;
    this._tail.prev = this._head;
  }

  append(value) {
    this._linkBefore(this._tail, value);
  }

  prepend(value) {
    this._linkBefore(this._head.next, value);
  }

  delete(value) {
    let node = this._head.next;
    while (node !== this._tail) {
      if (node.value === value) {
        this._unlink(node);
        return true;
      }
      node = node.next;
    }
    return false;
  }

  toList() {
    const values = [];
    let node = this._head.next;
    while (node !== this._tail) {
      values.push(node.value);
      node = node.next;
    }
    return values;
  }

  toReversed() {
    const values = [];
    let node = this._tail.prev;
    while (node !== this._head) {
      values.push(node.value);
      node = node.prev;
    }
    return values;
  }

  _linkBefore(node, value) {
    const previous = node.prev;
    const created = new Node(value);
    created.prev = previous;
    created.next = node;
    previous.next = created;
    node.prev = created;
  }

  _unlink(node) {
    const previous = node.prev;
    const next = node.next;
    previous.next = next;
    next.prev = previous;
  }
}
