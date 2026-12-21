export function wiggleSort(values) {
  // Reversed halves: small values on even seats, large values on odd seats.
  const ordered = values.slice().sort((a, b) => a - b);
  const cut = Math.floor((ordered.length + 1) / 2);
  const small = ordered.slice(0, cut).reverse();
  const large = ordered.slice(cut).reverse();
  const out = new Array(ordered.length);
  for (let index = 0; index < small.length; index += 1) out[index * 2] = small[index];
  for (let index = 0; index < large.length; index += 1) out[index * 2 + 1] = large[index];
  return out;
}
