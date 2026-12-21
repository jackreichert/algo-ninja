export function countedThread(text, word) {
  // Walk the word from the end so one text letter updates every match once.
  if (word === "") return 1;
  const ways = new Array(word.length + 1).fill(0n);
  ways[0] = 1n;
  for (const char of text) {
    for (let index = word.length; index >= 1; index -= 1) {
      if (word[index - 1] === char) ways[index] += ways[index - 1];
    }
  }
  // A JavaScript number rounds past 2^53. A bigint keeps the exact count.
  const count = ways[word.length];
  return count <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(count) : count;
}
