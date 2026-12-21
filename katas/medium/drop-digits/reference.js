export function dropDigits(digits, k) {
  const kept = [];
  for (const mark of digits) {
    while (k && kept.length && kept[kept.length - 1] > mark) {
      kept.pop();
      k -= 1;
    }
    kept.push(mark);
  }
  if (k) {
    kept.splice(kept.length - k, k);
  }
  const trimmed = kept.join("").replace(/^0+/, "");
  return trimmed || "0";
}
