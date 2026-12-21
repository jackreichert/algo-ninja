export function oneEdit(left, right) {
  // One mismatch spends the only edit. A second mismatch is too many.
  let leftChars = [...left];
  let rightChars = [...right];
  if (Math.abs(leftChars.length - rightChars.length) > 1) return false;
  if (leftChars.length > rightChars.length) {
    const swap = leftChars;
    leftChars = rightChars;
    rightChars = swap;
  }
  let shortIndex = 0;
  let longIndex = 0;
  let used = false;
  while (shortIndex < leftChars.length && longIndex < rightChars.length) {
    if (leftChars[shortIndex] === rightChars[longIndex]) {
      shortIndex += 1;
      longIndex += 1;
      continue;
    }
    if (used) return false;
    used = true;
    if (leftChars.length === rightChars.length) shortIndex += 1;
    longIndex += 1;
  }
  return true;
}
