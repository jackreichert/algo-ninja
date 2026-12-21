export function maxChunks(values) {
  // The prefix is a whole chunk once its max equals its last index.
  let seen = -1;
  let count = 0;
  for (let index = 0; index < values.length; index += 1) {
    seen = Math.max(seen, values[index]);
    if (seen === index) count += 1;
  }
  return count;
}
