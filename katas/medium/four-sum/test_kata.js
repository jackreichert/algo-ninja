import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { fourSum } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(fourSum([1, 0, -1, 0, -2, 2], 0), [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]);
});

test("examples_2", () => {
  assert.deepEqual(fourSum([2, 2, 2, 2, 2], 8), [[2, 2, 2, 2]]);
});

test("examples_3", () => {
  assert.deepEqual(fourSum([], 0), []);
});

test("repeated values once", () => {
  const values = [0, 0, 0, 0];
  assert.deepEqual(fourSum(values, 0), [[0, 0, 0, 0]]);
  assert.deepEqual(values, [0, 0, 0, 0]);
});

test("repeated values once_1", () => {
  assert.deepEqual(fourSum([1, 2, 3], 100), []);
});
