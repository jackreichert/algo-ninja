function badLane(lane) {
  return typeof lane !== "string" || lane === "";
}

function oneMark(mark) {
  if (typeof mark !== "string" || mark === "") {
    return false;
  }
  // length counts UTF-16 units. An emoji is one mark and two units.
  let count = 0;
  for (const _char of mark) {
    count += 1;
    if (count > 1) {
      return false;
    }
  }
  return count === 1;
}

function readMove(move) {
  if (!Array.isArray(move) || move.length !== 3) {
    throw new Error("move");
  }
  const [lane, mark, next] = move;
  if (badLane(lane) || badLane(next)) {
    throw new Error("lane");
  }
  if (!oneMark(mark)) {
    throw new Error("mark");
  }
  return [lane, mark, next];
}

export function routeCard(start, accept, moves, marks) {
  if (typeof start !== "string" || start === "") {
    throw new Error("start");
  }
  if (!Array.isArray(accept) || accept.some((lane) => badLane(lane))) {
    throw new Error("accept");
  }
  if (!Array.isArray(moves) || typeof marks !== "string") {
    throw new Error("card");
  }
  const table = new Map();
  for (const move of moves) {
    const [lane, mark, next] = readMove(move);
    let row = table.get(lane);
    if (row === undefined) {
      row = new Map();
      table.set(lane, row);
    }
    if (row.has(mark) && row.get(mark) !== next) {
      // Same lane and mark are one move only when next agrees.
      throw new Error("conflict");
    }
    row.set(mark, next);
  }
  const allowed = new Set(accept);
  let lane = start;
  for (const mark of marks) {
    const row = table.get(lane);
    if (row === undefined || !row.has(mark)) {
      return false;
    }
    lane = row.get(mark);
  }
  return allowed.has(lane);
}
