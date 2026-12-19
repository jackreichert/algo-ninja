export function bracketsMatch(text) {
  const pairs = new Map([
    [")", "("],
    ["]", "["],
    ["}", "{"],
  ]);
  const openers = [];
  for (const char of text) {
    if ("([{".includes(char)) {
      openers.push(char);
      continue;
    }
    if (!pairs.has(char) || openers.length === 0 || openers.pop() !== pairs.get(char)) {
      return false;
    }
  }
  return openers.length === 0;
}
