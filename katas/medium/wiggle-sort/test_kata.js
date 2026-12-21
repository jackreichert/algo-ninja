import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { wiggleSort } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(wiggleSort([1, 5, 1, 1, 6, 4]), [1, 6, 1, 5, 1, 4]);
});

test("examples_2", () => {
  assert.deepEqual(wiggleSort([1, 3, 2, 2, 3, 1]), [2, 3, 1, 3, 1, 2]);
});

test("examples_3", () => {
  assert.deepEqual(wiggleSort([1]), [1]);
});

test("odd_length_ends_on_a_valley", () => {
  const values = [1, 2, 3];
  assert.deepEqual(wiggleSort(values), [2, 3, 1]);
  assert.deepEqual(values, [1, 2, 3]);
});

test("unsorted_example_stays", () => {
  const values = [1, 5, 1, 1, 6, 4];
  assert.deepEqual(wiggleSort(values), [1, 6, 1, 5, 1, 4]);
  assert.deepEqual(values, [1, 5, 1, 1, 6, 4]);
});
