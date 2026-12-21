export function palindromeCuts(text) {
  // A cut before a palindromic suffix costs one plus the cuts already paid.
  const length = text.length;
  if (length === 0) return 0;
  const isPal = Array.from({ length }, () => new Array(length).fill(false));
  for (let end = 0; end < length; end += 1) {
    for (let start = 0; start <= end; start += 1) {
      if (
        text[start] === text[end] &&
        (end - start <= 2 || isPal[start + 1][end - 1])
      ) {
        isPal[start][end] = true;
      }
    }
  }
  const cuts = Array.from({ length }, (_, index) => index);
  for (let end = 0; end < length; end += 1) {
    if (isPal[0][end]) {
      cuts[end] = 0;
      continue;
    }
    for (let start = 1; start <= end; start += 1) {
      if (isPal[start][end]) {
        const paid = cuts[start - 1] + 1;
        if (paid < cuts[end]) cuts[end] = paid;
      }
    }
  }
  return cuts[length - 1];
}
