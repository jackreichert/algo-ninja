import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { maxChunks } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(maxChunks([1, 0, 2, 3, 4]), 4);
});

test("examples_2", () => {
  assert.equal(maxChunks([4, 3, 2, 1, 0]), 1);
});

test("already_sorted", () => {
  const values = [0, 1, 2];
  assert.equal(maxChunks(values), 3);
  assert.deepEqual(values, [0, 1, 2]);
});

test("already_sorted_1", () => {
  assert.equal(maxChunks([]), 0);
});

test("unsorted_example_stays", () => {
  const values = [1, 0, 2, 3, 4];
  assert.equal(maxChunks(values), 4);
  assert.deepEqual(values, [1, 0, 2, 3, 4]);
});
