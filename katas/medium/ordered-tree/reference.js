export class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

export function orderedTree(root) {
  function walk(node, low, high) {
    if (node === null) {
      return true;
    }
    // A value sitting on a bound is out of order.
    if ((low !== null && node.value <= low) || (high !== null && node.value >= high)) {
      return false;
    }
    return walk(node.left, low, node.value) && walk(node.right, node.value, high);
  }
  return walk(root, null, null);
}
