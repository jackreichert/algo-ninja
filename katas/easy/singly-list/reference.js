class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}

export class SinglyList {
  constructor() {
    this._head = null;
    this._tail = null;
  }

  append(value) {
    const node = new Node(value);
    // An empty list has no tail. The new node is both ends.
    if (this._tail === null) {
      this._head = node;
      this._tail = node;
      return;
    }
    this._tail.next = node;
    this._tail = node;
  }

  prepend(value) {
    const node = new Node(value, this._head);
    this._head = node;
    // The new node is the only node, so it is the tail as well.
    if (this._tail === null) {
      this._tail = node;
    }
  }

  delete(value) {
    let previous = null;
    let current = this._head;
    while (current !== null) {
      if (current.value === value) {
        // The first node has no previous node. The head itself has to move.
        if (previous === null) {
          this._head = current.next;
        } else {
          previous.next = current.next;
        }
        // The deleted node was the tail. The next append has to chain off the node before it.
        if (current === this._tail) {
          this._tail = previous;
        }
        return true;
      }
      previous = current;
      current = current.next;
    }
    return false;
  }

  toList() {
    const values = [];
    let current = this._head;
    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }
    return values;
  }
}
