export function preview(args) {
  const active = new Set();
  let remaining = 48;

  function describe(value, depth) {
    if (typeof value === "function") return "[Function]";
    if (value === null || typeof value !== "object") return String(value).slice(0, 4096);
    if (active.has(value)) return "[Circular]";
    if (depth === 3) return "…";

    const array = Array.isArray(value);
    const fields = [];
    active.add(value);
    for (const key in value) {
      if (fields.length >= 12 || remaining-- <= 0) {
        fields.push("…");
        break;
      }
      const descriptor = Object.getOwnPropertyDescriptor(value, key);
      if (!descriptor || !("value" in descriptor)) continue;
      const label = array ? "" : key.slice(0, 128) + ": ";
      fields.push(label + describe(descriptor.value, depth + 1));
    }
    active.delete(value);
    return (array ? "[" : "{") + fields.join(", ") + (array ? "]" : "}");
  }

  try {
    return args.slice(0, 12).map(value => describe(value, 0)).join(" ").slice(0, 4096);
  } catch {
    return "[Unprintable]";
  }
}

// One worker runs one sheet. Keep the sheet URL separate from the test module.
let sheetURL;
function learnerLine(error) {
  if (!sheetURL) return;
  if (error?.fileName === sheetURL && error.lineNumber) return error.lineNumber;
  for (const frame of String(error?.stack ?? "").split("\n")) {
    const start = frame.indexOf(sheetURL + ":");
    if (start < 0 || !/^(?:\s*at .*|.*@)$/.test(frame.slice(0, start))) continue;
    const location = /^:(\d+):\d+\)?$/.exec(frame.slice(start + sheetURL.length));
    if (location) return Number(location[1]);
  }
}

async function loadModule(text, learner = false) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/javascript" }));
  try {
    if (learner) sheetURL = url;
    return await import(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}

// The corpus compares primitive values, nested arrays and records. Match
// enumerable own properties, including holes, without serializing the inputs.
function same(actual, expected, seen = new Map()) {
  if (Object.is(actual, expected)) return true;
  if (!actual || !expected || typeof actual !== "object" || typeof expected !== "object" ||
      Object.getPrototypeOf(actual) !== Object.getPrototypeOf(expected)) return false;
  if (Array.isArray(actual) && actual.length !== expected.length) return false;
  if (seen.has(actual)) return seen.get(actual) === expected;
  seen.set(actual, expected);
  const keys = value => Reflect.ownKeys(value).filter(key =>
    Object.prototype.propertyIsEnumerable.call(value, key));
  const left = keys(actual);
  const result = left.length === keys(expected).length && left.every(key =>
    Object.prototype.propertyIsEnumerable.call(expected, key) &&
    same(actual[key], expected[key], seen));
  seen.delete(actual);
  return result;
}

function fail(message = "Assertion failed") {
  throw new Error(message);
}

function compare(matches) {
  return (actual, expected, message) => {
    if (!matches(actual, expected)) fail(message ?? "Assertion failed for " + preview([actual, expected]));
  };
}

export const assertions = {
  equal: compare(Object.is),
  notEqual: compare((left, right) => !Object.is(left, right)),
  deepEqual: compare(same),
  fail,
  throws(run, Type, message) {
    try {
      run();
    } catch (error) {
      if (Type && !(error instanceof Type)) throw error;
      return;
    }
    fail(message ?? "Missing expected exception");
  },
  doesNotMatch: compare((source, pattern) => !pattern.test(source)),
};

export function harnessText({ exports, body }) {
  return `export function register(test, assert, sheet, editorFS) {
    const { ${exports.join(", ")} } = sheet;
    const process = { env: { DOJO_REFERENCE: "0", DOJO_SUBMIT: "0" } };
    const kataDir = ".";
    const path = { join: (dir, name) => dir + "/" + name };
    const { readFileSync } = editorFS;
    ${body}
  }`;
}

export async function runSuite(suite, register, sheet, source, setId, setCase = () => {}, report = () => {}) {
  for (const name of suite.exports) {
    if (typeof sheet[name] !== "function") throw new Error("Missing function export " + name);
  }
  const cases = [];
  const editorFS = {
    readFileSync(path, encoding) {
      if (path !== "./solution.js" || encoding !== "utf8") throw new Error("Unsupported source read");
      return source;
    },
  };
  let checks;
  let current;
  const tracked = {
    ...assertions,
    published(index, check) {
      current = {index, passed: false};
      checks.push(current);
      setCase(index);
      try {
        check();
        current.passed = true;
      } finally {
        setCase(undefined);
      }
    },
    capture(value) {
      current.actual = preview([value]).slice(0, 512);
      return value;
    },
  };
  register((id, run) => cases.push({ id, run }), tracked, sheet, editorFS);
  if (cases.length !== suite.names.length || cases.some(({ id }, i) => id !== suite.names[i])) {
    throw new Error("Unexpected JavaScript test registrations");
  }
  const results = [];
  for (const { id, run } of cases) {
    checks = [];
    setId(id);
    try {
      await run();
      results.push({ id, passed: true });
    } catch (error) {
      const message = String(error).slice(0, 1024);
      results.push({ id, passed: false, error: message, line: learnerLine(error) });
      report(message, id, checks.find(check => !check.passed)?.index);
    } finally {
      if (checks.length) results[results.length - 1].checks = checks;
      setId(undefined);
    }
  }
  return results;
}

async function execute(source, tests, assets, emit, ready) {
  const suite = JSON.parse(tests);
  const harness = await loadModule(harnessText(suite));
  let testId, caseIndex;
  for (const channel of ["log", "info", "warn", "error", "table"]) {
    console[channel] = (...args) => emit(channel, preview(args), testId, caseIndex);
  }
  ready();
  const sheet = await loadModule(source, true);
  return runSuite(suite, harness.register, sheet, source,
    id => { testId = id; }, index => { caseIndex = index; },
    (message, id, index) => emit("error", message, id, index));
}

// Arguments are the array the page posted. They are not spliced into source.
export async function executeExample(source, example, _assets, emit, ready) {
  const entry = example.entry;
  const args = example.args;
  let testId;
  for (const channel of ["log", "info", "warn", "error", "table"]) {
    console[channel] = (...items) => emit(channel, preview(items), testId);
  }
  ready();
  const sheet = await loadModule(source, true);
  const fn = sheet[entry];
  if (typeof fn !== "function") throw new Error("Missing function export " + entry);
  return preview([await fn(...args)]);
}
