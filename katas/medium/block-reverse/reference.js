export function blockReverse(values, k) {
  if (k < 1) throw new Error("k must be at least 1");
  const out = [];
  for (let start = 0; start < values.length; start += k) {
    const block = values.slice(start, start + k);
    if (block.length === k) out.push(...block.reverse());
    else out.push(...block);
  }
  return out;
}
