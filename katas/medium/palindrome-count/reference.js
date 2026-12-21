export function palindromeCount(text) {
  // Every center, odd and even, counts each palindrome it can grow.
  let count = 0;
  for (let center = 0; center < text.length; center += 1) {
    let left = center;
    let right = center;
    while (left >= 0 && right < text.length && text[left] === text[right]) {
      count += 1;
      left -= 1;
      right += 1;
    }
    left = center;
    right = center + 1;
    while (left >= 0 && right < text.length && text[left] === text[right]) {
      count += 1;
      left -= 1;
      right += 1;
    }
  }
  return count;
}
