export function largestNumber(values) {
  // a belongs first when the concatenation a+b reads larger than b+a.
  const parts = values.map((value) => String(value));
  parts.sort((a, b) => {
    const left = a + b;
    const right = b + a;
    if (left > right) return -1;
    if (left < right) return 1;
    return 0;
  });
  if (!parts.length || parts[0] === "0") return "0";
  return parts.join("");
}
