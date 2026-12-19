export function groupedLabels(words) {
  const groups = new Map();
  const order = [];
  for (const word of words) {
    const key = [...word].sort((a, b) => a.codePointAt(0) - b.codePointAt(0)).join("");
    if (!groups.has(key)) {
      order.push(key);
      groups.set(key, []);
    }
    groups.get(key).push(word);
  }
  return order.map((key) => groups.get(key));
}
