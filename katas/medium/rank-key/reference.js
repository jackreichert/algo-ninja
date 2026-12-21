export function rankKey(tree, k) {
  // Inorder visits keys from smallest to largest.
  let count = 0;
  let answer = 0;
  function walk(node) {
    if (node === null || count >= k) return;
    walk(node[1]);
    if (count >= k) return;
    count += 1;
    if (count === k) {
      answer = node[0];
      return;
    }
    walk(node[2]);
  }
  walk(tree);
  return answer;
}
