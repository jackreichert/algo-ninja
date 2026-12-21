export function linkCopy(nodes) {
  // Each pair is a new list, so the copy does not share rows with the input.
  return nodes.map((node) => [node[0], node[1]]);
}
