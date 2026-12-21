export function bitCounts(n) {
  // Dropping the last bit leaves a count that is already stored.
  const ans = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i += 1) {
    ans[i] = ans[i >> 1] + (i & 1);
  }
  return ans;
}
