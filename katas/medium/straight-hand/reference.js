export function straightHand(hand, width) {
  if (hand.length % width !== 0) {
    return false;
  }
  const counts = new Map();
  for (const card of hand) {
    counts.set(card, (counts.get(card) || 0) + 1);
  }
  const starts = [...counts.keys()].sort((a, b) => a - b);
  for (const start of starts) {
    const need = counts.get(start);
    if (!need) {
      continue;
    }
    for (let offset = 0; offset < width; offset += 1) {
      const card = start + offset;
      const have = counts.get(card) || 0;
      if (have < need) {
        return false;
      }
      counts.set(card, have - need);
    }
  }
  return true;
}
