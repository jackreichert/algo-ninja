export function friendGroups(people, bonds) {
  const parent = Array.from({ length: people }, (_, person) => person);
  const find = (person) => {
    while (parent[person] !== person) {
      parent[person] = parent[parent[person]];
      person = parent[person];
    }
    return person;
  };
  for (const [left, right] of bonds) {
    const rootLeft = find(left);
    const rootRight = find(right);
    if (rootLeft !== rootRight) parent[rootRight] = rootLeft;
  }
  let groups = 0;
  for (let person = 0; person < people; person += 1) {
    if (find(person) === person) groups += 1;
  }
  return groups;
}
