import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { mergeBlocks } = kata;

void readFileSync;

test("test_examples_1", () => {
  assert.deepEqual(mergeBlocks([[1, 3], [2, 6], [8, 10], [15, 18]]), [[1, 6], [8, 10], [15, 18]]);
});

test("test_examples_2", () => {
  assert.deepEqual(mergeBlocks([[1, 4], [4, 5]]), [[1, 5]]);
});

test("test_examples_3", () => {
  assert.deepEqual(mergeBlocks([[1, 4], [0, 4]]), [[0, 4]]);
});

test("test_examples_4", () => {
  assert.deepEqual(mergeBlocks([]), []);
});

test("test_unsorted_nested_and_disjoint_1", () => {
  assert.deepEqual(mergeBlocks([[8, 10], [1, 3], [2, 6]]), [[1, 6], [8, 10]]);
});

test("test_unsorted_nested_and_disjoint_2", () => {
  assert.deepEqual(mergeBlocks([[1, 10], [2, 3], [4, 6]]), [[1, 10]]);
});

test("test_unsorted_nested_and_disjoint_3", () => {
  assert.deepEqual(mergeBlocks([[5, 6], [1, 2]]), [[1, 2], [5, 6]]);
});

test("test_identical_and_negative_1", () => {
  assert.deepEqual(mergeBlocks([[1, 1], [1, 1]]), [[1, 1]]);
});

test("test_identical_and_negative_2", () => {
  assert.deepEqual(mergeBlocks([[-3, -1], [-2, 4], [10, 10]]), [[-3, 4], [10, 10]]);
});

test("test_rejects_a_reversed_block", () => {
  assert.throws(() => mergeBlocks([[2, 1]]), Error);
  assert.throws(() => mergeBlocks([[0, 2], [5, 4]]), Error);
});

test("point and touching chain", () => {
  assert.deepEqual(mergeBlocks([[4, 4], [2, 4], [1, 2], [4, 6]]), [[1, 6]]);
});
