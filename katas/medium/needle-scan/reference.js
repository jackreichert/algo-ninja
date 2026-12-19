export function needleScan(haystack, needle) {
  const hay = [...haystack];
  const pin = [...needle];
  if (pin.length === 0) {
    return 0;
  }
  const border = Array(pin.length).fill(0);
  let length = 0;
  for (let index = 1; index < pin.length; index += 1) {
    while (length > 0 && pin[index] !== pin[length]) {
      length = border[length - 1];
    }
    if (pin[index] === pin[length]) {
      length += 1;
    }
    border[index] = length;
  }
  let matched = 0;
  for (let index = 0; index < hay.length; index += 1) {
    const char = hay[index];
    while (matched > 0 && char !== pin[matched]) {
      // The border is the longest prefix that is also this suffix. Fall back to it, not to zero.
      matched = border[matched - 1];
    }
    if (char === pin[matched]) {
      matched += 1;
    }
    if (matched === pin.length) {
      return index - matched + 1;
    }
  }
  return -1;
}
