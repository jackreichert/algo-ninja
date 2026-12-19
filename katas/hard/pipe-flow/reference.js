export function pipeFlow(towns, pipes, source, sink) {
  if (!Number.isInteger(towns) || towns < 1) {
    throw new Error("towns must be at least 1");
  }
  if (!Number.isInteger(source) || !Number.isInteger(sink) || source < 0 || sink < 0 || source >= towns || sink >= towns) {
    throw new Error("town out of range");
  }
  const cap = Array.from({ length: towns }, () => Array(towns).fill(0));
  for (const pipe of pipes) {
    if (!Array.isArray(pipe) || pipe.length !== 3 || pipe.some((value) => !Number.isInteger(value))) {
      throw new Error("a pipe needs two towns and an amount");
    }
    const [src, dst, amount] = pipe;
    if (src < 0 || dst < 0 || src >= towns || dst >= towns) {
      throw new Error("town out of range");
    }
    if (amount < 0) {
      throw new Error("amount must be non-negative");
    }
    cap[src][dst] += amount;
  }
  if (source === sink) {
    return 0;
  }
  let total = 0;
  while (true) {
    const parent = Array(towns).fill(-1);
    parent[source] = source;
    const queue = [source];
    let head = 0;
    while (head < queue.length && parent[sink] === -1) {
      const town = queue[head];
      head += 1;
      for (let nxt = 0; nxt < towns; nxt += 1) {
        if (parent[nxt] === -1 && cap[town][nxt] > 0) {
          parent[nxt] = town;
          queue.push(nxt);
        }
      }
    }
    if (parent[sink] === -1) {
      return total;
    }
    let flow = null;
    let town = sink;
    while (town !== source) {
      const prev = parent[town];
      const room = cap[prev][town];
      flow = flow === null ? room : Math.min(flow, room);
      town = prev;
    }
    town = sink;
    while (town !== source) {
      const prev = parent[town];
      cap[prev][town] -= flow;
      // The reverse pipe is the water you can give back. A later path may need that room.
      cap[town][prev] += flow;
      town = prev;
    }
    total += flow;
  }
}
