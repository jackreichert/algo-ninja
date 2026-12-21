export function sideView(tree) {
  // The last node of each breadth-first row is the side view.
  if (tree === null) return [];
  const view = [];
  let level = [tree];
  while (level.length) {
    view.push(level[level.length - 1][0]);
    const next = [];
    for (const node of level) {
      if (node[1] !== null) next.push(node[1]);
      if (node[2] !== null) next.push(node[2]);
    }
    level = next;
  }
  return view;
}
