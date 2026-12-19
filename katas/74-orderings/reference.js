export function orderings(values) {
  if (new Set(values).size !== values.length) {
    throw new Error("values must be distinct");
  }
  const result = [];
  const used = new Array(values.length).fill(false);
  const path = [];
  function walk() {
    if (path.length === values.length) {
      result.push(path.slice());
      return;
    }
    for (let index = 0; index < values.length; index += 1) {
      if (used[index]) {
        continue;
      }
      used[index] = true;
      path.push(values[index]);
      walk();
      path.pop();
      used[index] = false;
    }
  }
  walk();
  return result;
}
