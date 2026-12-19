export class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

export function commonLead(root, a, b) {
  if (root === null) {
    return null;
  }
  const targets = new Set([a, b]);
  let matches = 0;
  // On exit, the change in matches counts targets in this subtree.
  const stack = [{ node: root }];
  while (stack.length > 0) {
    const { node, before } = stack.pop();
    if (before !== undefined) {
      if (matches - before === targets.size) {
        return node.value;
      }
      continue;
    }

    stack.push({ node, before: matches });
    if (targets.has(node.value)) {
      matches += 1;
    }
    if (node.right !== null) {
      stack.push({ node: node.right });
    }
    if (node.left !== null) {
      stack.push({ node: node.left });
    }
  }
  return null;
}
