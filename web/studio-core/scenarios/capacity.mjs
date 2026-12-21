const REQUIRED_INPUTS = Object.freeze([
  "recipients",
  "windowSeconds",
  "providerRequestsPerSecond",
  "reservedRequestsPerSecond",
  "requestsPerRecipient",
]);

const KNOWN_INPUTS = new Set([...REQUIRED_INPUTS, "queueDepth"]);

const RESULT_UNITS = Object.freeze({
  demandRequests: "request",
  demandPerSecond: "request/second",
  availablePerSecond: "request/second",
  attempts: "request",
  shortfall: "request",
  minimumSeconds: "second",
  planningMinutes: "minute",
});

function isPlainObject(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function invalid(errors) {
  return { ok: false, status: "invalid", errors };
}

function oneError(path, message) {
  return invalid([{ code: "invalid-input", path, message }]);
}

function gcd(left, right) {
  let a = left;
  let b = right;
  while (b !== 0) {
    const next = a % b;
    a = b;
    b = next;
  }
  return a;
}

function exactRatio(numerator, denominator) {
  const divisor = gcd(numerator, denominator);
  const reducedNumerator = numerator / divisor;
  const reducedDenominator = denominator / divisor;
  if (reducedDenominator === 1) return reducedNumerator;
  return { numerator: reducedNumerator, denominator: reducedDenominator };
}

function ceilDiv(numerator, denominator) {
  return Math.floor((numerator + denominator - 1) / denominator);
}

function figures(status, values) {
  return {
    ok: true,
    status,
    units: { ...RESULT_UNITS },
    ...values,
  };
}

// Queue depth is accepted so two designs can be compared. It is not throughput.
export function assessCapacity(input) {
  if (!isPlainObject(input)) return oneError("", "Capacity input must be an object.");

  const errors = [];
  for (const key of Object.keys(input)) {
    if (!KNOWN_INPUTS.has(key)) {
      errors.push({ code: "invalid-input", path: key, message: `Unexpected input "${key}".` });
      continue;
    }
    const value = input[key];
    if (typeof value !== "number" || !Number.isSafeInteger(value)) {
      errors.push({ code: "invalid-input", path: key, message: `${key} must be an integer.` });
      continue;
    }
    if (value < 0) {
      errors.push({ code: "invalid-input", path: key, message: `${key} cannot be negative.` });
    }
  }
  if (errors.length) return invalid(errors);

  for (const key of REQUIRED_INPUTS) {
    if (!Object.hasOwn(input, key)) return { ok: true, status: "pending" };
  }

  const recipients = input.recipients;
  const windowSeconds = input.windowSeconds;
  const providerRequestsPerSecond = input.providerRequestsPerSecond;
  const reservedRequestsPerSecond = input.reservedRequestsPerSecond;
  const requestsPerRecipient = input.requestsPerRecipient;

  if (windowSeconds === 0) return oneError("windowSeconds", "Window must be a positive number of seconds.");

  if (reservedRequestsPerSecond > providerRequestsPerSecond) {
    return oneError("reservedRequestsPerSecond", "Reserved throughput cannot exceed provider throughput.");
  }

  const demandRequests = recipients * requestsPerRecipient;
  if (!Number.isSafeInteger(demandRequests)) {
    return oneError("recipients", "Demand exceeds the integer range.");
  }

  const availablePerSecond = providerRequestsPerSecond - reservedRequestsPerSecond;
  const demandPerSecond = exactRatio(demandRequests, windowSeconds);
  if (availablePerSecond === 0) {
    return figures("infeasible", {
      demandRequests,
      demandPerSecond,
      availablePerSecond: 0,
      attempts: 0,
      shortfall: demandRequests,
      minimumSeconds: null,
      planningMinutes: null,
    });
  }

  const attempts = availablePerSecond * windowSeconds;
  const minuteDenominator = availablePerSecond * 60;
  if (!Number.isSafeInteger(attempts) || !Number.isSafeInteger(minuteDenominator)) {
    return oneError("windowSeconds", "Capacity figures exceed the integer range.");
  }
  const planningSum = demandRequests + minuteDenominator - 1;
  if (!Number.isSafeInteger(planningSum)) {
    return oneError("recipients", "Planning figure exceeds the integer range.");
  }

  const shortfall = demandRequests > attempts ? demandRequests - attempts : 0;
  return figures(shortfall === 0 ? "feasible" : "infeasible", {
    demandRequests,
    demandPerSecond,
    availablePerSecond,
    attempts,
    shortfall,
    minimumSeconds: exactRatio(demandRequests, availablePerSecond),
    planningMinutes: ceilDiv(demandRequests, minuteDenominator),
  });
}

export function compareCapacity(baseline, alternative) {
  return {
    baseline: assessCapacity(baseline),
    alternative: assessCapacity(alternative),
  };
}
