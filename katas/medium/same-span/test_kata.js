import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sameSpan } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(sameSpan("aabaab"), [0, 1, 0, 3, 1, 0]);
});

test("examples_2", () => {
  assert.deepEqual(sameSpan("aaaa"), [0, 3, 2, 1]);
});

test("examples_3", () => {
  assert.deepEqual(sameSpan(""), []);
});

test("interior copy_1", () => {
  assert.deepEqual(sameSpan("abab"), [0, 0, 2, 0]);
});

test("interior copy_2", () => {
  assert.deepEqual(sameSpan("abc"), [0, 0, 0]);
});
