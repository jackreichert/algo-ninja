export function ringGreater(values) {
  const size = values.length;
  const answer = new Array(size).fill(null);
  const waiting = [];
  for (let step = 0; step < size * 2; step += 1) {
    const index = step % size;
    const current = values[index];
    while (waiting.length > 0 && values[waiting[waiting.length - 1]] < current) {
      answer[waiting.pop()] = current;
    }
    if (step < size) {
      waiting.push(index);
    }
  }
  return answer;
}
