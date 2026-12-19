export function nestPairs(pairs) {
  if (pairs < 0) {
    throw new Error("negative");
  }
  const built = [];
  function walk(opener, closer, current) {
    if (opener === pairs && closer === pairs) {
      built.push(current);
      return;
    }
    if (opener < pairs) {
      walk(opener + 1, closer, current + "(");
    }
    // A closer is legal only while an opener is still unmatched.
    if (closer < opener) {
      walk(opener, closer + 1, current + ")");
    }
  }
  walk(0, 0, "");
  return built;
}
