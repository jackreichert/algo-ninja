import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { rollHash } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(rollHash("ababa", "aba"), [0, 2]);
});

test("examples_2", () => {
  assert.deepEqual(rollHash("aaaa", "aa"), [0, 1, 2]);
});

test("examples_3", () => {
  assert.deepEqual(rollHash("abc", ""), []);
});

test("examples_4", () => {
  assert.deepEqual(rollHash("abc", "abcd"), []);
});

test("later hit_1", () => {
  assert.deepEqual(rollHash("abcabc", "abc"), [0, 3]);
});

test("later hit_2", () => {
  assert.deepEqual(rollHash("abc", "z"), []);
});
