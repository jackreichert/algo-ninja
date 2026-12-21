export function calendarBook(slots) {
  // Only accepted slots occupy time. A shared endpoint conflicts.
  const accepted = [];
  const result = [];
  for (const [start, end] of slots) {
    const ok = accepted.every(([bookedStart, bookedEnd]) => end < bookedStart || start > bookedEnd);
    result.push(ok);
    if (ok) accepted.push([start, end]);
  }
  return result;
}
