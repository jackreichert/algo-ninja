export function dockLight(events) {
  // A listed word is legal in only one mode. A missing pair rejects.
  const moves = new Map([
    ["red", new Map([["arrive", "amber"]])],
    ["amber", new Map([["clear", "green"]])],
    ["green", new Map([["leave", "red"]])],
  ]);
  let mode = "red";
  for (const event of events) {
    const row = moves.get(mode);
    const next = row === undefined ? undefined : row.get(event);
    if (next === undefined) {
      return null;
    }
    mode = next;
  }
  return mode;
}
