export class PlainTree {
  constructor(value) {
    this._value = value;
    this._left = null;
    this._right = null;
  }

  left(value) {
    // This side already holds a subtree. Replacing it would drop that subtree.
    if (this._left !== null) {
      throw new Error("left is taken");
    }
    const child = new PlainTree(value);
    this._left = child;
    return child;
  }

  right(value) {
    // This side already holds a subtree. Replacing it would drop that subtree.
    if (this._right !== null) {
      throw new Error("right is taken");
    }
    const child = new PlainTree(value);
    this._right = child;
    return child;
  }

  inorder() {
    const values = [];
    if (this._left !== null) {
      values.push(...this._left.inorder());
    }
    // Left subtree, then this value. Appending this value before the left subtree is a preorder walk.
    values.push(this._value);
    if (this._right !== null) {
      values.push(...this._right.inorder());
    }
    return values;
  }

  height() {
    // A missing child has height 0. Counting it as 1 makes a leaf report 2.
    const leftHeight = this._left === null ? 0 : this._left.height();
    const rightHeight = this._right === null ? 0 : this._right.height();
    return 1 + Math.max(leftHeight, rightHeight);
  }
}
