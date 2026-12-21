export function taskGaps(tasks, gap) {
  // The busiest letters set the frame. Extra tasks only fill idle slots.
  if (!tasks.length) return 0;
  const counts = new Map();
  for (const task of tasks) counts.set(task, (counts.get(task) || 0) + 1);
  let hottest = 0;
  for (const value of counts.values()) hottest = Math.max(hottest, value);
  let ties = 0;
  for (const value of counts.values()) {
    if (value === hottest) ties += 1;
  }
  return Math.max(tasks.length, (hottest - 1) * (gap + 1) + ties);
}
