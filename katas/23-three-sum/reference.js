export function threeSum(values) {
  const ordered = values.slice().sort((a, b) => a - b);
  const found = [];
  for (let index = 0; index < ordered.length; index++) {
    const value = ordered[index];
    if (index && value === ordered[index - 1]) {
      continue;
    }
    let lo = index + 1;
    let hi = ordered.length - 1;
    while (lo < hi) {
      const total = value + ordered[lo] + ordered[hi];
      if (total === 0) {
        found.push([value, ordered[lo], ordered[hi]]);
        lo += 1;
        hi -= 1;
        while (lo < hi && ordered[lo] === ordered[lo - 1]) {
          lo += 1;
        }
        while (lo < hi && ordered[hi] === ordered[hi + 1]) {
          hi -= 1;
        }
      } else if (total < 0) {
        lo += 1;
      } else {
        hi -= 1;
      }
    }
  }
  return found;
}
