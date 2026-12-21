import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { nextOrder } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(nextOrder([1, 2, 3]), [1, 3, 2]);
});

test("examples_2", () => {
  assert.deepEqual(nextOrder([3, 2, 1]), [1, 2, 3]);
});

test("examples_3", () => {
  assert.deepEqual(nextOrder([1, 1, 5]), [1, 5, 1]);
});

test("examples_4", () => {
  assert.deepEqual(nextOrder([1, 3, 2]), [2, 1, 3]);
});

test("examples_5", () => {
  assert.deepEqual(nextOrder([1, 2, 2]), [2, 1, 2]);
});

test("leaves_values_unchanged", () => {
  const values = [1, 2, 3];
  assert.deepEqual(nextOrder(values), [1, 3, 2]);
  assert.deepEqual(values, [1, 2, 3]);
});

test("leaves_values_unchanged_1", () => {
  assert.deepEqual(nextOrder([]), []);
});

test("leaves_values_unchanged_2", () => {
  assert.deepEqual(nextOrder([4]), [4]);
});
