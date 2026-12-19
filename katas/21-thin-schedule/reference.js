export function thinSchedule(blocks) {
  if (blocks.some(([start, end]) => end < start)) {
    throw new Error("bad block");
  }
  const ordered = [...blocks].sort((left, right) => left[1] - right[1] || left[0] - right[0]);
  let kept = 0;
  let lastEnd = null;
  for (const [start, end] of ordered) {
    // A touch counts as a conflict: start == lastEnd cannot both stay.
    if (lastEnd !== null && start <= lastEnd) {
      continue;
    }
    kept += 1;
    lastEnd = end;
  }
  return blocks.length - kept;
}
