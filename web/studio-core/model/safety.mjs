const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const MAX_DEPTH = 32;
const NODE_ID = /^[A-Za-z][A-Za-z0-9_-]{0,63}$/;
const SLUG = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

export function issue(code, path, message) {
  return { code, path, message };
}

export function malformed(errors) {
  return { ok: false, status: "malformed", errors };
}

export function isPlainObject(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

export function byteLength(text) {
  return new TextEncoder().encode(text).length;
}

export function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

export function isSafeIntegerAtLeast(value, minimum) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= minimum;
}

export function supportedVersion(value, supported) {
  return typeof value === "number" && supported.includes(value);
}

export function checkNodeId(value, path, errors) {
  if (typeof value === "string" && UNSAFE_KEYS.has(value)) {
    errors.push(issue("unsafe-key", path, `Id "${value}" is not allowed.`));
    return false;
  }
  if (typeof value !== "string" || !NODE_ID.test(value)) {
    errors.push(issue(
      "malformed",
      path,
      "Use an id that starts with a letter and contains only letters, numbers, underscores, or hyphens.",
    ));
    return false;
  }
  return true;
}

export function checkSlug(value, path, errors, what) {
  if (typeof value === "string" && UNSAFE_KEYS.has(value)) {
    errors.push(issue("unsafe-key", path, `${what} "${value}" is not allowed.`));
    return false;
  }
  if (typeof value === "string" && /^[0-9]+$/.test(value)) {
    errors.push(issue(
      "malformed",
      path,
      `${what} "${value}" follows course order. Use a stable slug such as "notifications".`,
    ));
    return false;
  }
  if (typeof value !== "string" || value.length > 64 || !SLUG.test(value)) {
    errors.push(issue("malformed", path, `${what} must be a lowercase slug such as "notifications".`));
    return false;
  }
  return true;
}

export function claimId(seen, id, path, errors) {
  const previous = seen.get(id);
  if (previous) {
    errors.push(issue("duplicate-id", path, `Id "${id}" is already used at ${previous}.`));
    return false;
  }
  seen.set(id, path);
  return true;
}

export function unknownKeys(value, allowed, path, errors) {
  for (const key of Object.getOwnPropertyNames(value)) {
    if (UNSAFE_KEYS.has(key)) {
      errors.push(issue("unsafe-key", joinPath(path, key), `Key "${key}" is not allowed.`));
    } else if (!allowed.has(key)) {
      errors.push(issue("unknown-key", joinPath(path, key), `Key "${key}" is not part of this document.`));
    }
  }
}

export function missingKey(value, key, path, errors, message) {
  if (!Object.hasOwn(value, key)) {
    errors.push(issue("malformed", joinPath(path, key), message));
    return true;
  }
  return false;
}

export function joinPath(parent, key) {
  if (!parent) return String(key);
  if (typeof key === "number") return `${parent}[${key}]`;
  return `${parent}.${key}`;
}

export function findUnsafe(value, path, errors, depth) {
  if (depth > MAX_DEPTH) {
    errors.push(issue("malformed", path, "Import is nested too deeply."));
    return;
  }
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) {
      findUnsafe(value[index], `${path}[${index}]`, errors, depth + 1);
    }
    return;
  }
  if (value === null || typeof value !== "object") return;
  if (!isPlainObject(value)) {
    errors.push(issue("malformed", path || "$", "Import contains an unsupported object."));
    return;
  }
  if (Object.getOwnPropertySymbols(value).length > 0) {
    errors.push(issue("unsafe-key", path || "$", "Symbol keys are not allowed."));
  }
  for (const key of Object.getOwnPropertyNames(value)) {
    const keyPath = joinPath(path, key);
    if (UNSAFE_KEYS.has(key)) {
      errors.push(issue("unsafe-key", keyPath, `Key "${key}" is not allowed.`));
      continue;
    }
    let nested;
    try {
      nested = value[key];
    } catch {
      errors.push(issue("malformed", keyPath, "Import contains an unreadable property."));
      continue;
    }
    findUnsafe(nested, keyPath, errors, depth + 1);
  }
}

export function nonEmptyString(value, path, errors, message) {
  if (typeof value !== "string" || value.trim() === "") {
    errors.push(issue("malformed", path, message));
    return false;
  }
  return true;
}
