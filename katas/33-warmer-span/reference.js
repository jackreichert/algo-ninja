export function warmerSpan(temps) {
  const answer = new Array(temps.length).fill(0);
  const waiting = [];
  for (let index = 0; index < temps.length; index += 1) {
    const temp = temps[index];
    // An equal temperature is not warmer.
    while (waiting.length > 0 && temps[waiting[waiting.length - 1]] < temp) {
      const previous = waiting.pop();
      answer[previous] = index - previous;
    }
    waiting.push(index);
  }
  return answer;
}
