export function zigzagRows(root) {
  if (root === null) return [];
  const rows = [];
  let level = [root];
  let leftToRight = true;
  while (level.length) {
    const values = level.map((node) => node[0]);
    if (!leftToRight) values.reverse();
    rows.push(values);
    const next = [];
    for (const node of level) {
      if (node[1] !== null) next.push(node[1]);
      if (node[2] !== null) next.push(node[2]);
    }
    level = next;
    leftToRight = !leftToRight;
  }
  return rows;
}
