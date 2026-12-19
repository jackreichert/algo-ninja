class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

function heightOf(node) {
  return node === null ? 0 : node.height;
}

function refresh(node) {
  node.height = 1 + Math.max(heightOf(node.left), heightOf(node.right));
}

function leanOf(node) {
  return heightOf(node.left) - heightOf(node.right);
}

function rotateRight(node) {
  const child = node.left;
  node.left = child.right;
  child.right = node;
  refresh(node);
  refresh(child);
  return child;
}

function rotateLeft(node) {
  const child = node.right;
  node.right = child.left;
  child.left = node;
  refresh(node);
  refresh(child);
  return child;
}

function rebalance(node) {
  refresh(node);
  const lean = leanOf(node);
  // A left-heavy node whose left child leans right is a zigzag. Rotate the child first.
  if (lean > 1) {
    if (leanOf(node.left) < 0) {
      node.left = rotateLeft(node.left);
    }
    return rotateRight(node);
  }
  if (lean < -1) {
    if (leanOf(node.right) > 0) {
      node.right = rotateRight(node.right);
    }
    return rotateLeft(node);
  }
  return node;
}

export class EvenTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const place = (node) => {
      if (node === null) {
        return new Node(value);
      }
      if (value === node.value) {
        return node;
      }
      if (value < node.value) {
        node.left = place(node.left);
      } else {
        node.right = place(node.right);
      }
      return rebalance(node);
    };
    this.root = place(this.root);
  }

  contains(value) {
    let node = this.root;
    while (node !== null) {
      if (value === node.value) {
        return true;
      }
      node = value < node.value ? node.left : node.right;
    }
    return false;
  }

  inorder() {
    const values = [];
    const walk = (node) => {
      if (node === null) {
        return;
      }
      walk(node.left);
      values.push(node.value);
      walk(node.right);
    };
    walk(this.root);
    return values;
  }

  height() {
    return heightOf(this.root);
  }
}
