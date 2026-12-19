export function bucketSort(values) {
  if (values.some((value) => value < 0)) {
    throw new Error("values must be non-negative");
  }
  if (values.length === 0) {
    return [];
  }
  let peak = values[0];
  for (const value of values) {
    if (value > peak) {
      peak = value;
    }
  }
  if (peak === 0) {
    return new Array(values.length).fill(0);
  }
  const buckets = [];
  for (let index = 0; index < values.length; index += 1) {
    buckets.push([]);
  }
  // peak + 1 keeps the last value inside the bucket list.
  const span = peak + 1;
  for (const value of values) {
    const index = bucketIndex(value, values.length, span);
    buckets[index].push(value);
  }
  const ordered = [];
  for (const bucket of buckets) {
    for (const value of insertion(bucket)) {
      ordered.push(value);
    }
  }
  return ordered;
}

function bucketIndex(value, count, span) {
  return Number((BigInt(value) * BigInt(count)) / BigInt(span));
}

function insertion(values) {
  const ordered = values.slice();
  for (let index = 1; index < ordered.length; index += 1) {
    const current = ordered[index];
    let hole = index - 1;
    // A strict greater-than keeps equals in the order they entered the bucket.
    while (hole >= 0 && ordered[hole] > current) {
      ordered[hole + 1] = ordered[hole];
      hole -= 1;
    }
    ordered[hole + 1] = current;
  }
  return ordered;
}
