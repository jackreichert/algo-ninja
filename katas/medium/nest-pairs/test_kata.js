import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { nestPairs } = kata;

test("examples_1", () => {
  assert.deepEqual(nestPairs(2), ["(())", "()()"]);
});

test("examples_2", () => {
  assert.deepEqual(nestPairs(1), ["()"]);
});

test("examples_3", () => {
  assert.deepEqual(nestPairs(0), [""]);
});

test("three", () => {
  assert.deepEqual(nestPairs(3), ["((()))", "(()())", "(())()", "()(())", "()()()"]);
});

test("negative", () => {
  assert.throws(() => nestPairs(-1), Error);
});
