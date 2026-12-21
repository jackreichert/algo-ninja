export function minArrows(balloons) {
  // Shoot at the current end. A later start past that end needs a new arrow.
  if (!balloons.length) return 0;
  const ordered = balloons.slice().sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  let arrows = 1;
  let end = ordered[0][1];
  for (let index = 1; index < ordered.length; index += 1) {
    const start = ordered[index][0];
    const stop = ordered[index][1];
    if (start <= end) continue;
    arrows += 1;
    end = stop;
  }
  return arrows;
}
