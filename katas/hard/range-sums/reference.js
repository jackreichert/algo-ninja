export function rangeSums(values, ops) {
  // set sends the delta new - old. A sum is two prefixes.
  const length = values.length;
  const tree = new Array(length + 1).fill(0n);
  const current = values.map((value) => BigInt(value));

  function add(index, delta) {
    let i = index + 1;
    while (i <= length) {
      tree[i] += delta;
      i += i & -i;
    }
  }

  function prefix(index) {
    let total = 0n;
    let i = index;
    while (i > 0) {
      total += tree[i];
      i -= i & -i;
    }
    return total;
  }

  function publish(total) {
    // A JavaScript number rounds a prefix past 2^53. A bigint keeps the exact sum.
    const limit = BigInt(Number.MAX_SAFE_INTEGER);
    return total <= limit && total >= -limit ? Number(total) : total;
  }

  for (let index = 0; index < current.length; index += 1) add(index, current[index]);
  const out = [];
  for (const [op, left, right] of ops) {
    if (op === "sum") out.push(publish(prefix(right + 1) - prefix(left)));
    else {
      const next = BigInt(right);
      add(left, next - current[left]);
      current[left] = next;
    }
  }
  return out;
}
