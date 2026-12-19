export class UnionFind {
  constructor(size) {
    if (size < 0) {
      throw new Error("size");
    }
    this._parent = Array.from({ length: size }, (_, index) => index);
    this._rank = Array.from({ length: size }, () => 0);
    this._count = size;
  }

  find(item) {
    this._check(item);
    let root = item;
    while (this._parent[root] !== root) {
      root = this._parent[root];
    }
    while (item !== root) {
      const next = this._parent[item];
      this._parent[item] = root;
      item = next;
    }
    return root;
  }

  union(left, right) {
    let leftRoot = this.find(left);
    let rightRoot = this.find(right);
    if (leftRoot === rightRoot) {
      return;
    }
    if (this._rank[leftRoot] < this._rank[rightRoot]) {
      [leftRoot, rightRoot] = [rightRoot, leftRoot];
    }
    this._parent[rightRoot] = leftRoot;
    if (this._rank[leftRoot] === this._rank[rightRoot]) {
      this._rank[leftRoot] += 1;
    }
    this._count -= 1;
  }

  connected(left, right) {
    return this.find(left) === this.find(right);
  }

  count() {
    return this._count;
  }

  _check(item) {
    if (item < 0 || item >= this._parent.length) {
      throw new Error("item");
    }
  }
}
