export function alienOrder(words) {
  const graph = new Map();
  const indeg = new Map();
  for (const word of words) {
    for (const char of word) {
      if (!indeg.has(char)) indeg.set(char, 0);
      if (!graph.has(char)) graph.set(char, new Set());
    }
  }
  for (let i = 0; i + 1 < words.length; i += 1) {
    const prev = words[i];
    const next = words[i + 1];
    if (prev.length > next.length && prev.startsWith(next)) return "";
    const limit = Math.min(prev.length, next.length);
    for (let j = 0; j < limit; j += 1) {
      if (prev[j] !== next[j]) {
        const edges = graph.get(prev[j]);
        if (!edges.has(next[j])) {
          edges.add(next[j]);
          indeg.set(next[j], indeg.get(next[j]) + 1);
        }
        break;
      }
    }
  }
  const ready = [];
  for (const [char, degree] of indeg) {
    if (degree === 0) ready.push(char);
  }
  ready.sort();
  const order = [];
  while (ready.length) {
    const char = ready.shift();
    order.push(char);
    for (const nxt of graph.get(char)) {
      const degree = indeg.get(nxt) - 1;
      indeg.set(nxt, degree);
      if (degree === 0) {
        ready.push(nxt);
        ready.sort();
      }
    }
  }
  if (order.length !== indeg.size) return "";
  return order.join("");
}
