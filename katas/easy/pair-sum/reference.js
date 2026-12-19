export function pairSum(values, target) {
  const seen = new Map();
  for (let index = 0; index < values.length; index += 1) {
    const value = values[index];
    const need = target - value;
    if (seen.has(need)) {
      return [seen.get(need), index];
    }
    if (!seen.has(value)) {
      seen.set(value, index);
    }
  }
  return null;
}
