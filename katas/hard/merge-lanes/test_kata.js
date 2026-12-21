import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { mergeLanes } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(mergeLanes([[1, 4, 5], [1, 3, 4], [2, 6]]), [1, 1, 2, 3, 4, 4, 5, 6]);
});

test("examples_2", () => {
  assert.deepEqual(mergeLanes([[], [1]]), [1]);
});

test("examples_3", () => {
  assert.deepEqual(mergeLanes([]), []);
});

test("equal heads_1", () => {
  assert.deepEqual(mergeLanes([[1, 3], [1, 2]]), [1, 1, 2, 3]);
});

test("equal heads_2", () => {
  assert.deepEqual(mergeLanes([[], []]), []);
});
