export function rollHash(haystack, needle) {
  if (needle.length === 0 || needle.length > haystack.length) return [];
  const base = 256n;
  const mod = 1000000007n;
  const width = needle.length;
  let high = 1n;
  for (let i = 1; i < width; i += 1) high = (high * base) % mod;
  let needleHash = 0n;
  let window = 0n;
  for (let i = 0; i < width; i += 1) {
    needleHash = (needleHash * base + BigInt(needle.charCodeAt(i))) % mod;
    window = (window * base + BigInt(haystack.charCodeAt(i))) % mod;
  }
  const starts = [];
  const matches = (start) => haystack.slice(start, start + width) === needle;
  if (window === needleHash && matches(0)) starts.push(0);
  for (let index = width; index < haystack.length; index += 1) {
    window = (window - BigInt(haystack.charCodeAt(index - width)) * high) % mod;
    if (window < 0n) window += mod;
    window = (window * base + BigInt(haystack.charCodeAt(index))) % mod;
    const start = index - width + 1;
    if (window === needleHash && matches(start)) starts.push(start);
  }
  return starts;
}
