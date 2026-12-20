export function liveTally(events) {
  // Tick stays live. Sending it back to idle would drop the rest of the stretch.
  const moves = new Map([
    ["idle", new Map([["arm", ["live", 0]]])],
    [
      "live",
      new Map([
        ["drop", ["idle", 0]],
        ["tick", ["live", 1]],
      ]),
    ],
  ]);
  let mode = "idle";
  let total = 0;
  for (const event of events) {
    const row = moves.get(mode);
    const step = row === undefined ? undefined : row.get(event);
    if (step === undefined) {
      return null;
    }
    mode = step[0];
    total += step[1];
  }
  return total;
}
