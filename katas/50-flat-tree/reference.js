export class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

export function flatTree(root) {
  if (root === null) {
    return "";
  }
  const parts = [];
  function walk(node) {
    if (node === null) {
      // A missing child is still a token. Skipping it moves every later value.
      parts.push("#");
      return;
    }
    parts.push(String(node.value));
    walk(node.left);
    walk(node.right);
  }
  walk(root);
  return parts.join(",");
}

export function readFlat(text) {
  if (text === "") {
    return null;
  }
  const tokens = text.split(",");
  let index = 0;
  function take() {
    if (index >= tokens.length) {
      throw new Error("short");
    }
    const token = tokens[index];
    index += 1;
    if (token === "#") {
      return null;
    }
    if (!/^-?\d+$/.test(token)) {
      throw new Error("bad token");
    }
    const node = new Node(Number(token));
    node.left = take();
    node.right = take();
    return node;
  }
  const root = take();
  if (root === null || index !== tokens.length) {
    throw new Error("malformed");
  }
  return root;
}
