export function dropKey(root, key) {
  if (root === null) return null;
  const [value, left, right] = root;
  if (key < value) return [value, dropKey(left, key), right];
  if (key > value) return [value, left, dropKey(right, key)];
  if (left === null) return right;
  if (right === null) return left;
  let successor = right;
  while (successor[1] !== null) successor = successor[1];
  return [successor[0], left, dropKey(right, successor[0])];
}
