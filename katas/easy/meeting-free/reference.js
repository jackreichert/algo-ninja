export function meetingFree(intervals) {
  // Sorted by start, a shared endpoint is start <= previous end.
  const ordered = intervals.map((span) => span.slice()).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let previous = null;
  for (const [start, end] of ordered) {
    if (previous !== null && start <= previous) return false;
    previous = end;
  }
  return true;
}
