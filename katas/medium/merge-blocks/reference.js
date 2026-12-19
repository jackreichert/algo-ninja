export function mergeBlocks(blocks) {
  for (const [start, end] of blocks) {
    if (end < start) {
      throw new Error("end before start");
    }
  }
  const ordered = blocks.slice().sort((left, right) => {
    if (left[0] !== right[0]) {
      return left[0] < right[0] ? -1 : 1;
    }
    if (left[1] !== right[1]) {
      return left[1] < right[1] ? -1 : 1;
    }
    return 0;
  });
  const merged = [];
  for (const [start, end] of ordered) {
    // Touching blocks share an endpoint and stay one block.
    if (merged.length === 0 || start > merged[merged.length - 1][1]) {
      merged.push([start, end]);
    } else {
      const [prevStart, prevEnd] = merged[merged.length - 1];
      merged[merged.length - 1] = [prevStart, Math.max(prevEnd, end)];
    }
  }
  return merged;
}
