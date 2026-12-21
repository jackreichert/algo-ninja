export function textJustify(words, width) {
  // Left gaps take the remainder. The last line keeps its spare spaces at the end.
  const lines = [];
  let index = 0;
  while (index < words.length) {
    let end = index;
    let used = 0;
    while (end < words.length) {
      const need = end === index ? words[end].length : words[end].length + 1;
      if (used + need > width) break;
      used += need;
      end += 1;
    }
    const row = end - index;
    let line;
    if (end === words.length || row === 1) {
      line = words.slice(index, end).join(" ");
      line += " ".repeat(width - line.length);
    } else {
      let letters = 0;
      for (let k = index; k < end; k += 1) letters += words[k].length;
      const spaces = width - letters;
      const gaps = row - 1;
      const base = Math.floor(spaces / gaps);
      const extra = spaces % gaps;
      const parts = [];
      for (let k = index; k < end - 1; k += 1) {
        const pad = base + (k - index < extra ? 1 : 0);
        parts.push(words[k], " ".repeat(pad));
      }
      parts.push(words[end - 1]);
      line = parts.join("");
    }
    lines.push(line);
    index = end;
  }
  return lines;
}
