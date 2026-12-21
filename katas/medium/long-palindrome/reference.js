export function longPalindrome(text) {
  // Expand every center and keep the first slice that sets a new maximum length.
  if (!text.length) return "";
  let start = 0;
  let best = 1;
  function expand(left, right) {
    while (left >= 0 && right < text.length && text[left] === text[right]) {
      left -= 1;
      right += 1;
    }
    return [left + 1, right - 1];
  }
  for (let index = 0; index < text.length; index += 1) {
    for (const [left, right] of [expand(index, index), expand(index, index + 1)]) {
      const size = right - left + 1;
      if (size > best) {
        start = left;
        best = size;
      }
    }
  }
  return text.slice(start, start + best);
}
