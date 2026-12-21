function isPlainObject(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function invalid(errors) {
  return { ok: false, errors };
}

function readWhole(value, path, errors) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    errors.push({ path, message: `${path} must be a non-negative integer.` });
    return null;
  }
  return value;
}

function readBucket(value, path, errors) {
  if (!isPlainObject(value)) {
    errors.push({ path, message: `${path} must be an object.` });
    return null;
  }
  const refillPerSecond = readWhole(value.refillPerSecond, `${path}.refillPerSecond`, errors);
  const burstTokens = readWhole(value.burstTokens, `${path}.burstTokens`, errors);
  if (refillPerSecond === null || burstTokens === null) return null;
  return { refillPerSecond, burstTokens };
}

// Refill and burst are separate sums. A full bucket plus refill covers one interval, not a sustained rate.
export function compareAllocations(allocations, budget) {
  const errors = [];
  if (!Array.isArray(allocations) || allocations.length === 0) {
    return invalid([{ path: "allocations", message: "Allocations need at least one region." }]);
  }
  const regions = [];
  for (let index = 0; index < allocations.length; index += 1) {
    const region = readBucket(allocations[index], `allocations[${index}]`, errors);
    if (region) regions.push(region);
  }
  const shared = readBucket(budget, "budget", errors);
  if (errors.length || !shared) return invalid(errors);
  let refillPerSecond = 0;
  let burstTokens = 0;
  for (const region of regions) {
    refillPerSecond += region.refillPerSecond;
    burstTokens += region.burstTokens;
    if (!Number.isSafeInteger(refillPerSecond) || !Number.isSafeInteger(burstTokens)) {
      return invalid([{ path: "allocations", message: "Allocation sums exceed the integer range." }]);
    }
  }
  const several = regions.length >= 2;
  return {
    ok: true,
    regions: regions.length,
    refillPerSecond,
    burstTokens,
    refillWithinBudget: refillPerSecond <= shared.refillPerSecond,
    burstWithinBudget: burstTokens <= shared.burstTokens,
    refillCopied: several && regions.every((region) => region.refillPerSecond >= shared.refillPerSecond),
    burstCopied: several && regions.every((region) => region.burstTokens >= shared.burstTokens),
  };
}

export function sustainedAdmission(burstTokens, refillPerSecond, seconds) {
  const errors = [];
  const burst = readWhole(burstTokens, "burstTokens", errors);
  const refill = readWhole(refillPerSecond, "refillPerSecond", errors);
  const window = readWhole(seconds, "seconds", errors);
  if (errors.length || burst === null || refill === null || window === null) return invalid(errors);
  const admitted = burst + refill * window;
  if (!Number.isSafeInteger(admitted)) {
    return invalid([{ path: "admitted", message: "Admission exceeds the integer range." }]);
  }
  return { ok: true, admitted };
}

export function skewedDemand(total, numerator, denominator) {
  const errors = [];
  const demand = readWhole(total, "total", errors);
  const share = readWhole(numerator, "numerator", errors);
  const parts = readWhole(denominator, "denominator", errors);
  if (errors.length || demand === null || share === null || parts === null) return invalid(errors);
  if (parts === 0 || share > parts) {
    return invalid([{ path: "denominator", message: "Share must be a fraction of the demand." }]);
  }
  if (demand % parts !== 0) {
    return invalid([{ path: "total", message: "Demand must divide evenly by the share denominator." }]);
  }
  return { ok: true, demand: (demand / parts) * share };
}
