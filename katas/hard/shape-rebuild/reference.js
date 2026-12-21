export function shapeRebuild(preorder, inorder) {
  if (!preorder.length || !inorder.length) return null;
  const index = new Map(inorder.map((value, place) => [value, place]));
  const build = (preLo, preHi, inLo, inHi) => {
    if (preLo > preHi) return null;
    const root = preorder[preLo];
    const mid = index.get(root);
    const leftCount = mid - inLo;
    const left = build(preLo + 1, preLo + leftCount, inLo, mid - 1);
    const right = build(preLo + leftCount + 1, preHi, mid + 1, inHi);
    return [root, left, right];
  };
  return build(0, preorder.length - 1, 0, inorder.length - 1);
}
