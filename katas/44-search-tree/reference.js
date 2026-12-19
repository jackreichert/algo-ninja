class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class SearchTree {
  constructor() {
    this._root = null;
    this._size = 0;
  }

  insert(value) {
    if (this._root === null) {
      this._root = new Node(value);
      this._size = 1;
      return;
    }
    let node = this._root;
    while (true) {
      if (value === node.value) {
        return;
      }
      if (value < node.value) {
        if (node.left === null) {
          node.left = new Node(value);
          this._size += 1;
          return;
        }
        node = node.left;
      } else {
        if (node.right === null) {
          node.right = new Node(value);
          this._size += 1;
          return;
        }
        node = node.right;
      }
    }
  }

  contains(value) {
    let node = this._root;
    while (node !== null) {
      if (value === node.value) {
        return true;
      }
      node = value < node.value ? node.left : node.right;
    }
    return false;
  }

  delete(value) {
    let parent = null;
    let node = this._root;
    while (node !== null && node.value !== value) {
      parent = node;
      node = value < node.value ? node.left : node.right;
    }
    if (node === null) {
      return;
    }

    // Copy the successor, then unlink it at its original position.
    if (node.left !== null && node.right !== null) {
      const target = node;
      parent = node;
      node = node.right;
      while (node.left !== null) {
        parent = node;
        node = node.left;
      }
      target.value = node.value;
    }

    const child = node.left ?? node.right;
    if (parent === null) {
      this._root = child;
    } else if (parent.left === node) {
      parent.left = child;
    } else {
      parent.right = child;
    }
    this._size -= 1;
  }

  size() {
    return this._size;
  }

  inorder() {
    const values = [];
    const stack = [];
    let node = this._root;
    while (stack.length > 0 || node !== null) {
      while (node !== null) {
        stack.push(node);
        node = node.left;
      }
      node = stack.pop();
      values.push(node.value);
      node = node.right;
    }
    return values;
  }
}
