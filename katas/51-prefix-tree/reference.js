class Node {
  constructor() {
    this.children = new Map();
    this.end = false;
  }
}

export class PrefixTree {
  constructor() {
    this._root = new Node();
  }

  insert(word) {
    let node = this._root;
    for (const char of word) {
      let child = node.children.get(char);
      if (child === undefined) {
        child = new Node();
        node.children.set(char, child);
      }
      node = child;
    }
    node.end = true;
  }

  contains(word) {
    const node = this._walk(word);
    return node !== null && node.end;
  }

  startsWith(prefix) {
    return this._walk(prefix) !== null;
  }

  _walk(text) {
    let node = this._root;
    for (const char of text) {
      node = node.children.get(char);
      if (node === undefined) {
        return null;
      }
    }
    return node;
  }
}
