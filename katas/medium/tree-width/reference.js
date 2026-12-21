export function treeWidth(root) {
  let best = 0;
  const height = (node) => {
    if (node === null) return 0;
    const left = height(node[1]);
    const right = height(node[2]);
    best = Math.max(best, left + right);
    return 1 + Math.max(left, right);
  };
  height(root);
  return best;
}
