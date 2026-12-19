export class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

export function closestValue(root, target) {
  let best = null;
  let node = root;
  while (node !== null) {
    const distance = Math.abs(node.value - target);
    const bestDistance = best === null ? null : Math.abs(best - target);
    const closer = best === null || distance < bestDistance;
    const tieToSmaller = best !== null && distance === bestDistance && node.value < best;
    if (closer || tieToSmaller) {
      best = node.value;
    }
    if (target < node.value) {
      node = node.left;
    } else if (target > node.value) {
      node = node.right;
    } else {
      return node.value;
    }
  }
  return best;
}
