export function teamMatch(left, right, edges) {
  // A taken task can move to another person when a later person needs it.
  const graph = Array.from({ length: left }, () => []);
  for (const [person, task] of edges) graph[person].push(task);
  const matchTask = new Array(right).fill(-1);
  function search(person, seen) {
    for (const task of graph[person]) {
      if (seen[task]) continue;
      seen[task] = true;
      const owner = matchTask[task];
      if (owner === -1 || search(owner, seen)) {
        matchTask[task] = person;
        return true;
      }
    }
    return false;
  }
  let total = 0;
  for (let person = 0; person < left; person += 1) {
    if (search(person, new Array(right).fill(false))) total += 1;
  }
  return total;
}
