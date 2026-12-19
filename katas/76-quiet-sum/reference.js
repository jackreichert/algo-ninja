export function quietSum(values) {
  if (values.some((value) => value < 0)) {
    throw new Error("values must be non-negative");
  }
  let bestWithoutPrev = 0;
  let bestWithPrev = 0;
  for (const value of values) {
    const nextWithout = bestWithPrev;
    const nextWith = Math.max(bestWithPrev, bestWithoutPrev + value);
    bestWithoutPrev = nextWithout;
    bestWithPrev = nextWith;
  }
  return bestWithPrev;
}
