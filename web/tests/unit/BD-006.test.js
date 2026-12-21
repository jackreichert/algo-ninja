import nodeAssert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { adaptJavaScript } from "../../scripts/js_catalog.mjs";
import { assertions, harnessText, runSuite } from "../../src/javascript-worker.js";

const read = folder => readFileSync(new URL(
  "../../../katas/" + folder + "/test_kata.js", import.meta.url), "utf8");
const sample = read("easy/phrase-palindrome");

function run(suite, sheet, source = "") {
  const register = new Function('"use strict";' + harnessText(suite).slice("export ".length) +
    "\nreturn register;")();
  return runSuite(suite, register, sheet, source, () => {});
}

test("strict primitive, array, identity and exception behavior agrees with Node", () => {
  const shared = {};
  for (const [method, ...args] of [
    ["equal", +0, -0], ["equal", NaN, NaN], ["equal", {}, {}],
    ["notEqual", shared, shared], ["notEqual", [], []],
    ["deepEqual", [1, [-0]], [1, [0]]], ["deepEqual", [{ a: NaN }], [{ a: NaN }]],
    ["deepEqual", Array(1), [undefined]], ["deepEqual", [], Array(1)],
    ["throws", () => { throw new TypeError(); }, Error],
    ["throws", () => { throw new Error(); }, TypeError],
    ["throws", () => { throw "string"; }, Error], ["throws", () => {}, Error],
    ["doesNotMatch", "dequeue", /\bdeque\b/], ["doesNotMatch", "deque", /\bdeque\b/],
    ["fail", "failure"],
  ]) {
    const passes = api => {
      try { api[method](...args); return true; } catch { return false; }
    };
    expect(passes(assertions), method).toBe(passes(nodeAssert));
  }
});

test("rejects unsupported imports, assertions and variable registrations", () => {
  for (const code of [
    'import "node:os";\n' + sample,
    sample.replace("test(", "test.skip("),
    sample.replace("assert.equal", "assert.ok"),
    sample.replace("test(", "if (true) test("),
    sample.replace("assert.equal", 'import("node:net"); assert.equal'),
  ]) expect(() => adaptJavaScript(code)).toThrow(/Unsupported/);
});

test("detects registration drift and missing exports before running tests", async () => {
  const suite = adaptJavaScript(sample);
  await expect(run(suite, {})).rejects.toThrow(/phrasePalindrome/);
  suite.names.pop();
  await expect(run(suite, { phrasePalindrome() {} })).rejects.toThrow(/registrations/);
});

test("preserves helper scope, identity and exact editor source in async tests", async () => {
  const loader = sample.slice(0, sample.indexOf('test("')).replace("phrasePalindrome", "Item, act");
  const suite = adaptJavaScript(loader + `
function check(item) { assert.equal(act(item), item); }
test("identity", () => { check(new Item()); });
test("source", async () => {
  const { readFileSync } = await import("node:fs");
  assert.equal(readFileSync(path.join(kataDir, "solution.js"), "utf8"), " x\\r\\n");
});
`);
  const sheet = { Item: class {}, act: item => item };
  expect((await run(suite, sheet, " x\r\n")).map(row => row.passed)).toEqual([true, true]);
  sheet.act = () => new sheet.Item();
  expect((await run(suite, sheet, " x\n")).map(row => row.passed)).toEqual([false, false]);
});

test("checks sort restrictions against editor text and catches mutation", async () => {
  const suite = adaptJavaScript(read("easy/bubble-sort"));
  const sheet = { bubbleSort: values => values.sort() };
  const clean = await run(suite, sheet, "");
  const banned = await run(suite, sheet, "// .sort(");
  expect(clean[0].passed).toBe(true);
  expect(banned[0].passed).toBe(false);
  expect(clean.slice(1).some(row => !row.passed)).toBe(true);
});
