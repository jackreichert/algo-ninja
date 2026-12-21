export function queueRebuild(people) {
  // Taller people are already seated, so in_front is the insert index.
  const ordered = people
    .map((person) => person.slice())
    .sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const queue = [];
  for (const person of ordered) queue.splice(person[1], 0, person);
  return queue;
}
