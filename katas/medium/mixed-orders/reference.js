export function mixedOrders(values) {
  // Sort a copy so equal values sit together and the lists come out in order.
  const items = [...values].sort((a, b) => a - b);
  const used = new Array(items.length).fill(false);
  const built = [];
  const path = [];
  function walk() {
    if (path.length === items.length) {
      built.push(path.slice());
      return;
    }
    for (let index = 0; index < items.length; index += 1) {
      if (used[index]) continue;
      if (index > 0 && items[index] === items[index - 1] && !used[index - 1]) {
        continue;
      }
      used[index] = true;
      path.push(items[index]);
      walk();
      path.pop();
      used[index] = false;
    }
  }
  walk();
  return built;
}
