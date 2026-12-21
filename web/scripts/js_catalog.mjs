import { parseAst } from "vite";

const required = [
  'import assert from "node:assert/strict";',
  'import path from "node:path";',
  'import { test } from "node:test";',
  'import { fileURLToPath } from "node:url";',
  'import { loadKata } from "../../../dojo/load_kata.js";',
];
const fs = 'import { readFileSync } from "node:fs";';
const methods = new Set(["equal", "notEqual", "deepEqual", "throws", "fail", "doesNotMatch"]);

// Only compile reviewed Node loader forms. The rest of the suite stays in one
// lexical scope so helpers, classes and object identities survive registration.
export function adaptJavaScript(tests) {
  const text = tests.replaceAll("\r\n", "\n");
  const statements = parseAst(text).body;
  const code = node => node ? text.slice(node.start, node.end) : "";
  function reject(node) {
    throw new Error("Unsupported JavaScript loader or construct: " + code(node).slice(0, 100));
  }
  const imports = new Set(required);
  let index = 0;
  while (statements[index]?.type === "ImportDeclaration") {
    const node = statements[index++];
    if (!imports.delete(code(node)) && code(node) !== fs) reject(node);
  }
  if (imports.size) throw new Error("Missing loader import: " + [...imports][0]);
  function consume(line) {
    if (code(statements[index]) !== line) return false;
    index++;
    return true;
  }
  if (!consume("const kataDir = path.dirname(fileURLToPath(import.meta.url));")) {
    reject(statements[index]);
  }
  const indirect = consume("const kata = await loadKata(kataDir);");
  const binding = statements[index++];
  const decl = binding?.declarations?.[0];
  if (binding?.kind !== "const" || binding.declarations.length !== 1 ||
      decl.id.type !== "ObjectPattern" || !decl.id.properties.length ||
      code(decl.init) !== (indirect ? "kata" : "await loadKata(kataDir)")) reject(binding);
  const exports = decl.id.properties.map(property => {
    if (!property.shorthand || property.value.type !== "Identifier") reject(property);
    return property.value.name;
  });
  consume("void readFileSync;");
  const names = [];
  const edits = [];
  const allowed = new Set();
  const start = statements[index]?.start;
  for (const node of statements.slice(index)) {
    if (node.type === "FunctionDeclaration" || code(node) === "void readFileSync;") continue;
    const call = node.expression;
    if (call?.type !== "CallExpression" || call.callee.name !== "test" ||
        call.arguments.length !== 2) reject(node);
    const [name, fn] = call.arguments;
    if (typeof name.value !== "string" || !name.value ||
        fn.type !== "ArrowFunctionExpression" || fn.params.length) reject(node);
    names.push(name.value);
    allowed.add(call.callee);
  }
  if (!names.length || new Set(names).size !== names.length) {
    throw new Error("Missing or duplicate JavaScript tests");
  }

  function inspect(node) {
    if (node.type === "ImportExpression") {
      if (code(node) !== 'import("node:fs")') reject(node);
      edits.push(node);
    }
    if (node.type === "Identifier" && node.name === "test" && !allowed.has(node)) reject(node);
    if (node.type === "MemberExpression" && node.object.name === "assert" &&
        (node.computed || !methods.has(node.property.name))) reject(node);
    for (const value of Object.values(node)) {
      if (Array.isArray(value)) value.forEach(child => child?.type && inspect(child));
      else if (value?.type) inspect(value);
    }
  }
  statements.slice(index).forEach(inspect);
  let body = text.slice(start);
  for (const node of edits.sort((a, b) => b.start - a.start)) {
    body = body.slice(0, node.start - start) + "editorFS" + body.slice(node.end - start);
  }
  return { names, exports, body };
}


// Wrap only direct equality checks with literal inputs from the published examples.
// Each published input must belong to a single independent test.
export function linkExamples(suite, entry, examples) {
  const lookup = new Map(examples.map(({input}, index) => [
    JSON.stringify(JSON.parse("[" + input.slice(input.indexOf("(") + 1, -1) + "]")), index,
  ]));
  suite.caseIds = Array(examples.length).fill(null);
  const source = suite.body;
  const code = node => source.slice(node.start, node.end);
  const edits = [];
  for (const statement of parseAst(source).body) {
    const test = statement.expression;
    if (test?.callee?.name !== "test") continue;
    for (const item of test.arguments[1].body.body ?? []) {
      const check = item.expression;
      if (check?.callee?.object?.name !== "assert" ||
          !["equal", "deepEqual"].includes(check.callee.property.name)) continue;
      const call = check.arguments[0];
      if (call?.callee?.name !== entry) continue;
      let args;
      try { args = call.arguments.map(arg => JSON.parse(code(arg))); }
      catch { continue; }
      const index = lookup.get(JSON.stringify(args));
      if (index === undefined) continue;
      if (test.arguments[1].body.body.length !== 1 || suite.caseIds[index] !== null) {
        throw new Error(`Give public case ${index + 1} its own unique test in ${entry}`);
      }
      suite.caseIds[index] = test.arguments[0].value;
      edits.push([check.start, check.end,
        "assert.published(" + index + ", () => " + source.slice(check.start, call.start) +
        "assert.capture(" + code(call) + ")" + source.slice(call.end, check.end) + ")"]);
    }
  }
  for (const [start, end, value] of edits.reverse()) {
    suite.body = suite.body.slice(0, start) + value + suite.body.slice(end);
  }
  return suite;
}
