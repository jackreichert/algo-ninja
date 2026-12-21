export function jumpReach(jumps) {
  // Carry the farthest index you can stand on. Past that, the end is gone.
  if (!jumps.length) return false;
  let farthest = 0;
  const last = jumps.length - 1;
  for (let index = 0; index < jumps.length; index += 1) {
    if (index > farthest) return false;
    const reach = index + jumps[index];
    if (reach > farthest) farthest = reach;
    if (farthest >= last) return true;
  }
  return true;
}
