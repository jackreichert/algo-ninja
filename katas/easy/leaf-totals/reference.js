export class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

export function leafTotals(root) {
  if (root === null) {
    return [];
  }
  const totals = [];
  function walk(node, running) {
    const total = running + node.value;
    if (node.left === null && node.right === null) {
      totals.push(total);
      return;
    }
    if (node.left !== null) {
      walk(node.left, total);
    }
    if (node.right !== null) {
      walk(node.right, total);
    }
  }
  walk(root, 0);
  return totals;
}
