export function editSpan(left, right) {
  const leftChars = [...left];
  const rightChars = [...right];
  const rows = leftChars.length + 1;
  const cols = rightChars.length + 1;
  let previous = Array.from({ length: cols }, (_, index) => index);
  for (let row = 1; row < rows; row += 1) {
    const current = [row];
    for (let col = 1; col < cols; col += 1) {
      if (leftChars[row - 1] === rightChars[col - 1]) {
        // Equal characters cost nothing. Copy the diagonal.
        current.push(previous[col - 1]);
      } else {
        current.push(1 + Math.min(previous[col], current[col - 1], previous[col - 1]));
      }
    }
    previous = current;
  }
  return previous[previous.length - 1];
}
