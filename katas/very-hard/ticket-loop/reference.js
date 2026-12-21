export function ticketLoop(tickets) {
  const graph = new Map();
  for (const [src, dst] of tickets) {
    if (!graph.has(src)) {
      graph.set(src, []);
    }
    graph.get(src).push(dst);
  }
  for (const dests of graph.values()) {
    dests.sort();
  }
  const route = [];

  function fly(airport) {
    const dests = graph.get(airport) || [];
    while (dests.length) {
      fly(dests.shift());
    }
    route.push(airport);
  }

  fly("JFK");
  route.reverse();
  return route;
}
