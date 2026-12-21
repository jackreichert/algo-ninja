export function sumPicks(coins, target) {
  const ordered = [...coins].sort((a, b) => a - b);
  const picks = [];
  const current = [];

  function choose(start, remain) {
    if (remain === 0) {
      picks.push(current.slice());
      return;
    }
    for (let index = start; index < ordered.length; index += 1) {
      const coin = ordered[index];
      if (coin > remain) {
        break;
      }
      current.push(coin);
      choose(index, remain - coin);
      current.pop();
    }
  }

  choose(0, target);
  return picks;
}
