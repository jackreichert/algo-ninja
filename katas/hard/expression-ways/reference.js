export function expressionWays(expr) {
  // Every operator is a split. Repeated results collapse at the end.
  const memo = new Map();

  function ways(text) {
    if (memo.has(text)) return memo.get(text);
    const found = [];
    for (let index = 0; index < text.length; index += 1) {
      const mark = text[index];
      if (mark !== "+" && mark !== "-" && mark !== "*") continue;
      for (const left of ways(text.slice(0, index))) {
        for (const right of ways(text.slice(index + 1))) {
          if (mark === "+") found.push(left + right);
          else if (mark === "-") found.push(left - right);
          else found.push(left * right);
        }
      }
    }
    const values = found.length ? found : [Number(text)];
    memo.set(text, values);
    return values;
  }

  return [...new Set(ways(expr))].sort((a, b) => a - b);
}
