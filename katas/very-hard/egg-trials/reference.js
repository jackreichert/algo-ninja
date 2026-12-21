export function eggTrials(eggs, floors) {
  // covered[e] is how many floors e eggs can settle in the current number of trials.
  if (floors <= 0 || eggs <= 0) {
    return 0;
  }
  const covered = Array(eggs + 1).fill(0);
  let moves = 0;
  while (covered[eggs] < floors) {
    moves += 1;
    for (let count = eggs; count >= 1; count -= 1) {
      const nxt = covered[count] + covered[count - 1] + 1;
      covered[count] = nxt > floors ? floors : nxt;
    }
  }
  return moves;
}
