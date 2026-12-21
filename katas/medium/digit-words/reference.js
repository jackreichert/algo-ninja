export function digitWords(digits) {
  if (digits.length === 0) return [];
  const letters = {
    2: "abc",
    3: "def",
    4: "ghi",
    5: "jkl",
    6: "mno",
    7: "pqrs",
    8: "tuv",
    9: "wxyz",
  };
  const words = [];
  const path = [];
  const walk = (place) => {
    if (place === digits.length) {
      words.push(path.join(""));
      return;
    }
    for (const char of letters[digits[place]]) {
      path.push(char);
      walk(place + 1);
      path.pop();
    }
  };
  walk(0);
  return words;
}
