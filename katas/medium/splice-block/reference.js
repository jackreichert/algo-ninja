export function spliceBlock(blocks, block) {
  let [start, end] = block;
  if (end < start || blocks.some(([left, right]) => right < left)) {
    throw new Error("bad block");
  }
  const merged = [];
  let index = 0;
  while (index < blocks.length && blocks[index][1] < start) {
    merged.push(blocks[index]);
    index += 1;
  }
  while (index < blocks.length && blocks[index][0] <= end) {
    // A touch (start == previous end) is the same stretch, so fold it in.
    start = Math.min(start, blocks[index][0]);
    end = Math.max(end, blocks[index][1]);
    index += 1;
  }
  merged.push([start, end]);
  merged.push(...blocks.slice(index));
  return merged;
}
