export function rockCrash(rocks) {
  const survived = [];
  for (const rock of rocks) {
    let alive = true;
    let current = rock;
    while (alive && current < 0 && survived.length && survived[survived.length - 1] > 0) {
      if (survived[survived.length - 1] < -current) {
        survived.pop();
        continue;
      }
      if (survived[survived.length - 1] === -current) {
        survived.pop();
      }
      alive = false;
    }
    if (alive) {
      survived.push(current);
    }
  }
  return survived;
}
