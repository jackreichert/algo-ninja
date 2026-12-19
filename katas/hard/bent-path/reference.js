export class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

export function bentPath(root) {
  if (root === null) {
    return null;
  }
  let best = root.value;
  function gain(node) {
    if (node === null) {
      return 0;
    }
    const left = Math.max(gain(node.left), 0);
    const right = Math.max(gain(node.right), 0);
    best = Math.max(best, node.value + left + right);
    // A parent can continue through only one arm. A negative arm is dropped.
    return node.value + Math.max(left, right);
  }
  gain(root);
  return best;
}
