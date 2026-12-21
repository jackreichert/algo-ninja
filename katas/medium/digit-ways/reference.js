export function digitWays(digits) {
  // A zero cannot start a letter. A pair counts only when it is 10 through 26.
  if (digits === "") return 1;
  const ways = new Array(digits.length + 1).fill(0n);
  ways[digits.length] = 1n;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    if (digits[index] === "0") continue;
    ways[index] = ways[index + 1];
    if (index + 1 < digits.length) {
      const pair = Number(digits.slice(index, index + 2));
      if (pair <= 26) ways[index] += ways[index + 2];
    }
  }
  // A JavaScript number rounds past 2^53. A bigint keeps the exact count.
  const count = ways[0];
  return count <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(count) : count;
}
