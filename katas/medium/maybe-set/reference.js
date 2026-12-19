export class MaybeSet {
  constructor(bits) {
    if (!Number.isInteger(bits) || bits < 1) {
      throw new Error("bits");
    }
    this.bits = bits;
    this.slots = Array(bits).fill(false);
  }

  indexes(text) {
    if (typeof text !== "string") {
      throw new Error("text");
    }
    let h1 = 2166136261;
    let h2 = 0;
    for (const char of text) {
      const code = char.codePointAt(0);
      h1 = Math.imul(h1 ^ code, 16777619) >>> 0;
      h2 = (Math.imul(h2, 131) + code) >>> 0;
    }
    return [h1 % this.bits, h2 % this.bits];
  }

  add(text) {
    const [left, right] = this.indexes(text);
    this.slots[left] = true;
    this.slots[right] = true;
  }

  mightContain(text) {
    const [left, right] = this.indexes(text);
    // A clear slot means this text was never added. A set slot only means some text hashed there.
    return this.slots[left] && this.slots[right];
  }
}
