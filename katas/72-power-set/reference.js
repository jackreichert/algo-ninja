export function powerSet(values) {
  const result = [];
  const subset = [];

  function walk(index) {
    if (index === values.length) {
      result.push(subset.slice());
      return;
    }
    subset.push(values[index]);
    walk(index + 1);
    subset.pop();
    walk(index + 1);
  }

  walk(0);
  return result;
}
