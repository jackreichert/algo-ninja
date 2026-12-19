export function containsSubsequence(values, sequence) {
  let wanted = 0;
  for (const value of values) {
    if (wanted < sequence.length && value === sequence[wanted]) {
      wanted += 1;
    }
  }
  return wanted === sequence.length;
}
