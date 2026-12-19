export class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

export function rowBands(root) {
  if (root === null) {
    return [];
  }
  const bands = [];
  let level = [root];
  while (level.length > 0) {
    bands.push(level.map((node) => node.value));
    const next = [];
    for (const node of level) {
      if (node.left !== null) {
        next.push(node.left);
      }
      if (node.right !== null) {
        next.push(node.right);
      }
    }
    level = next;
  }
  return bands;
}
