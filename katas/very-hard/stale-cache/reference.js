export class StaleCache {
  constructor(capacity) {
    if (capacity < 1) throw new Error("capacity must be at least 1");
    this.capacity = capacity;
    this.values = new Map();
    this.freq = new Map();
    this.buckets = new Map();
    this.minFreq = 0;
  }

  _touch(key) {
    const freq = this.freq.get(key);
    const bucket = this.buckets.get(freq);
    bucket.delete(key);
    if (bucket.size === 0) {
      this.buckets.delete(freq);
      if (this.minFreq === freq) this.minFreq += 1;
    }
    const raised = freq + 1;
    this.freq.set(key, raised);
    if (!this.buckets.has(raised)) this.buckets.set(raised, new Map());
    this.buckets.get(raised).set(key, true);
  }

  get(key) {
    if (!this.values.has(key)) return null;
    this._touch(key);
    return this.values.get(key);
  }

  put(key, value) {
    if (this.values.has(key)) {
      this.values.set(key, value);
      this._touch(key);
      return;
    }
    if (this.values.size >= this.capacity) {
      const bucket = this.buckets.get(this.minFreq);
      const evict = bucket.keys().next().value;
      bucket.delete(evict);
      if (bucket.size === 0) this.buckets.delete(this.minFreq);
      this.values.delete(evict);
      this.freq.delete(evict);
    }
    this.values.set(key, value);
    this.freq.set(key, 1);
    if (!this.buckets.has(1)) this.buckets.set(1, new Map());
    this.buckets.get(1).set(key, true);
    this.minFreq = 1;
  }
}
