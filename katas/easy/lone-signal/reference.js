export function loneSignal(signals) {
  if (signals.length === 0) {
    throw new Error("empty");
  }
  let folded = 0n;
  for (const signal of signals) {
    // A pair cancels, because x ^ x is 0. The lone id is what remains.
    // BigInt, because JavaScript ^ truncates to 32 bits.
    folded ^= BigInt(signal);
  }
  return Number(folded);
}
