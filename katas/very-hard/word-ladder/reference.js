export function wordLadder(begin, end, words) {
  const bank = new Set(words);
  if (!bank.has(end)) {
    return 0;
  }
  if (begin === end) {
    return 1;
  }
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const seen = new Set([begin]);
  const queue = [[begin, 1]];
  let head = 0;
  while (head < queue.length) {
    const [word, dist] = queue[head];
    head += 1;
    const chars = word.split("");
    for (let index = 0; index < chars.length; index += 1) {
      const saved = chars[index];
      for (const letter of letters) {
        if (letter === saved) {
          continue;
        }
        chars[index] = letter;
        const nxt = chars.join("");
        if (!bank.has(nxt) || seen.has(nxt)) {
          continue;
        }
        if (nxt === end) {
          return dist + 1;
        }
        seen.add(nxt);
        queue.push([nxt, dist + 1]);
      }
      chars[index] = saved;
    }
  }
  return 0;
}
