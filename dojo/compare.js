// Pair a worksheet with the reference during `dojo submit`.
// A data class stays on the worksheet so node identity tests keep working.
// A service method that returns one of its instances returns another paired
// object, so a chained call such as root.left(2).left(4) reaches both trees.
// Returning the receiver returns the same paired object.
// Arguments are copied before the worksheet runs. Class instances become plain
// objects because the reference only reads their fields.

export function pairExports(solution, reference) {
  const paired = {};
  for (const name of Object.keys(solution)) {
    if (name.startsWith("_")) {
      paired[name] = solution[name];
      continue;
    }
    paired[name] = pairExport(name, solution[name], reference[name]);
  }
  return paired;
}

function pairExport(name, value, other) {
  if (!isClass(value)) {
    if (typeof value === "function") {
      const referenceFn = typeof other === "function" ? other : missingFunction(name);
      return pairFunction(name, value, referenceFn);
    }
    return value;
  }
  if (hasPublicMethod(value)) {
    const referenceClass = isClass(other) ? other : missingClass(name);
    return pairClass(name, value, referenceClass);
  }
  return value;
}

function isClass(value) {
  return typeof value === "function" && Function.prototype.toString.call(value).startsWith("class");
}

function hasPublicMethod(value) {
  return methodNames(value).length > 0;
}

function methodNames(value) {
  const proto = value.prototype ?? {};
  return Object.getOwnPropertyNames(proto).filter((name) => {
    return name !== "constructor" && !name.startsWith("_") && typeof proto[name] === "function";
  });
}

function missingFunction(name) {
  return () => {
    throw new Error(`reference has no ${name}`);
  };
}

function missingClass(name) {
  return class Missing {
    constructor() {
      throw new Error(`reference has no ${name}`);
    }
  };
}

function pairFunction(name, solutionFn, referenceFn) {
  return function paired(...args) {
    return callBoth(
      name,
      (callArgs) => solutionFn(...callArgs),
      (callArgs) => referenceFn(...callArgs),
      args,
    );
  };
}

function pairClass(name, Solution, Reference) {
  class Paired {
    constructor(...args) {
      const boxes = {};
      callBoth(
        name,
        (callArgs) => {
          boxes.solution = new Solution(...callArgs);
        },
        (callArgs) => {
          boxes.reference = new Reference(...callArgs);
        },
        args,
      );
      this._solution = boxes.solution;
      this._reference = boxes.reference;
    }
  }
  Object.defineProperty(Paired, "name", { value: name });
  for (const methodName of methodNames(Solution)) {
    Paired.prototype[methodName] = function pairedMethod(...args) {
      const cloned = cloneArgs(args);
      const solution = invoke(() => this._solution[methodName](...args));
      const reference = invoke(() => this._reference[methodName](...cloned));
      if (solution.error && reference.error && solution.error.constructor === reference.error.constructor) {
        throw solution.error;
      }
      if (!solution.error && !reference.error && same(solution.result, reference.result)) {
        return rejoin(this, solution.result, reference.result, Solution, Reference, Paired);
      }
      throw new Error(
        `${name}.${methodName} disagrees with the reference: ${outcome(solution)} vs ${outcome(reference)}`,
      );
    };
  }
  return Paired;
}

function rejoin(proxy, solutionResult, referenceResult, Solution, Reference, Paired) {
  if (solutionResult === proxy._solution && referenceResult === proxy._reference) {
    return proxy;
  }
  if (solutionResult instanceof Solution && referenceResult instanceof Reference) {
    const child = Object.create(Paired.prototype);
    child._solution = solutionResult;
    child._reference = referenceResult;
    return child;
  }
  return solutionResult;
}

function callBoth(label, solutionCall, referenceCall, args) {
  const cloned = cloneArgs(args);
  const solution = invoke(() => solutionCall(args));
  const reference = invoke(() => referenceCall(cloned));
  if (solution.error && reference.error && solution.error.constructor === reference.error.constructor) {
    throw solution.error;
  }
  if (!solution.error && !reference.error && same(solution.result, reference.result)) {
    return solution.result;
  }
  throw new Error(
    `${label} disagrees with the reference: ${outcome(solution)} vs ${outcome(reference)}`,
  );
}

function invoke(call) {
  try {
    return { error: null, result: call() };
  } catch (error) {
    return { error, result: undefined };
  }
}

function cloneArgs(args) {
  try {
    return cloneValue(args, new Map());
  } catch (error) {
    throw new Error(`Could not copy the arguments: ${error.name}`);
  }
}

function cloneValue(value, seen) {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (typeof value.next === "function" && !Array.isArray(value) && !(value instanceof Set) && !(value instanceof Map)) {
    return value;
  }
  if (seen.has(value)) {
    return seen.get(value);
  }
  if (Array.isArray(value)) {
    const copy = [];
    seen.set(value, copy);
    for (const item of value) {
      copy.push(cloneValue(item, seen));
    }
    return copy;
  }
  if (value instanceof Set) {
    const copy = new Set();
    seen.set(value, copy);
    for (const item of value) {
      copy.add(cloneValue(item, seen));
    }
    return copy;
  }
  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy);
    for (const [key, item] of value) {
      copy.set(cloneValue(key, seen), cloneValue(item, seen));
    }
    return copy;
  }
  if (value instanceof Date) {
    return new Date(value.getTime());
  }
  const copy = {};
  seen.set(value, copy);
  for (const key of Object.keys(value)) {
    const item = value[key];
    if (typeof item !== "function") {
      copy[key] = cloneValue(item, seen);
    }
  }
  return copy;
}

function outcome(call) {
  if (call.error) {
    return clip(`raised ${call.error.name}: ${call.error.message}`);
  }
  return clip(safeRepr(call.result, new Set()));
}

function clip(text) {
  return text.length > 120 ? `${text.slice(0, 117)}...` : text;
}

function safeRepr(value, seen) {
  if (value === null) {
    return "null";
  }
  if (typeof value === "string") {
    return JSON.stringify(value);
  }
  if (typeof value !== "object") {
    return String(value);
  }
  if (seen.has(value)) {
    return "[Circular]";
  }
  seen.add(value);
  if (Array.isArray(value)) {
    return `[${value.map((item) => safeRepr(item, seen)).join(", ")}]`;
  }
  const keys = Object.keys(value).filter((key) => !key.startsWith("_") && typeof value[key] !== "function");
  return `{${keys.map((key) => `${key}: ${safeRepr(value[key], seen)}`).join(", ")}}`;
}

function same(left, right) {
  return walk(left, right, new Map(), new Set());
}

function walk(left, right, pairs, rights) {
  const stack = [[left, right]];
  while (stack.length > 0) {
    const [item, other] = stack.pop();
    if (!accept(item, other, stack, pairs, rights)) {
      return false;
    }
  }
  return true;
}

function accept(left, right, stack, pairs, rights) {
  if (left === right) {
    return true;
  }
  if (isPrimitive(left) || isPrimitive(right)) {
    return isPrimitive(left) && isPrimitive(right) && primitivesEqual(left, right);
  }
  if (typeof left === "function" || typeof right === "function") {
    return typeof left === "function" && typeof right === "function";
  }
  if (isIterator(left) || isIterator(right)) {
    return isIterator(left) && isIterator(right);
  }
  if (pairs.has(left)) {
    return pairs.get(left) === right;
  }
  if (rights.has(right)) {
    return false;
  }
  pairs.set(left, right);
  rights.add(right);
  if (Array.isArray(left) || Array.isArray(right)) {
    if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) {
      return false;
    }
    for (let index = left.length - 1; index >= 0; index -= 1) {
      stack.push([left[index], right[index]]);
    }
    return true;
  }
  if (left instanceof Date || right instanceof Date) {
    return left instanceof Date && right instanceof Date && left.getTime() === right.getTime();
  }
  if (left instanceof Set || right instanceof Set) {
    if (!(left instanceof Set) || !(right instanceof Set) || left.size !== right.size) {
      return false;
    }
    return sameMembers(left, right, pairs, rights);
  }
  const leftFields = publicFields(left);
  const rightFields = publicFields(right);
  if (leftFields.size !== rightFields.size) {
    return false;
  }
  for (const key of leftFields.keys()) {
    if (!rightFields.has(key)) {
      return false;
    }
    stack.push([leftFields.get(key), rightFields.get(key)]);
  }
  return true;
}

function sameMembers(left, right, pairs, rights) {
  const pending = [...right];
  const used = pending.map(() => false);
  for (const item of left) {
    let matched = false;
    for (let index = 0; index < pending.length; index += 1) {
      if (used[index]) {
        continue;
      }
      const trialPairs = new Map(pairs);
      const trialRights = new Set(rights);
      if (walk(item, pending[index], trialPairs, trialRights)) {
        used[index] = true;
        pairs.clear();
        for (const [key, value] of trialPairs) {
          pairs.set(key, value);
        }
        rights.clear();
        for (const value of trialRights) {
          rights.add(value);
        }
        matched = true;
        break;
      }
    }
    if (!matched) {
      return false;
    }
  }
  return true;
}

function isPrimitive(value) {
  return value === null || (typeof value !== "object" && typeof value !== "function");
}

function primitivesEqual(left, right) {
  if (typeof left !== typeof right) {
    return false;
  }
  if (typeof left === "number") {
    return left === right || (Number.isNaN(left) && Number.isNaN(right));
  }
  return Object.is(left, right);
}

function isIterator(value) {
  return value !== null
    && typeof value === "object"
    && typeof value.next === "function"
    && !Array.isArray(value)
    && !(value instanceof Set)
    && !(value instanceof Map);
}

function publicFields(value) {
  const fields = new Map();
  if (value === null || typeof value !== "object") {
    return fields;
  }
  for (const key of Object.keys(value)) {
    if (key.startsWith("_") || typeof value[key] === "function") {
      continue;
    }
    fields.set(key, value[key]);
  }
  return fields;
}
