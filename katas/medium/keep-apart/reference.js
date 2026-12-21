export function keepApart(text) {
  const last = new Map();
  for (let index = 0; index < text.length; index += 1) {
    last.set(text[index], index);
  }
  const parts = [];
  let start = 0;
  let end = 0;
  for (let index = 0; index < text.length; index += 1) {
    const seen = last.get(text[index]);
    if (seen > end) {
      end = seen;
    }
    if (index === end) {
      parts.push(end - start + 1);
      start = index + 1;
    }
  }
  return parts;
}
