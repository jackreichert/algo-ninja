const END = Symbol("end");

export class WildPrefix {
  constructor() {
    this.root = {};
  }

  insert(word) {
    let node = this.root;
    for (const char of word) {
      if (!node[char]) node[char] = {};
      node = node[char];
    }
    node[END] = true;
  }

  search(pattern) {
    const walk = (node, place) => {
      if (place === pattern.length) return node[END] === true;
      const char = pattern[place];
      if (char === ".") {
        return Object.keys(node).some((key) => walk(node[key], place + 1));
      }
      const child = node[char];
      return child !== undefined && walk(child, place + 1);
    };
    return walk(this.root, 0);
  }
}
