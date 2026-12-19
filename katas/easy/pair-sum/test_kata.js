import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { pairSum } = kata;

void readFileSync;

test("test_example_pairs", () => {
  assert.deepEqual(pairSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepEqual(pairSum([3, 2, 4], 6), [1, 2]);
  assert.deepEqual(pairSum([3, 3], 6), [0, 1]);
});

test("test_missing_pair_and_empty", () => {
  assert.equal(pairSum([1, 2, 3], 7), null);
  assert.equal(pairSum([], 0), null);
  assert.equal(pairSum([5], 10), null);
});

test("test_same_value_needs_two_indexes", () => {
  assert.deepEqual(pairSum([5, 5], 10), [0, 1]);
  assert.deepEqual(pairSum([5, 1, 5], 10), [0, 2]);
});

test("test_earliest_completed_pair_wins", () => {
  assert.deepEqual(pairSum([1, 4, 2, 3], 5), [0, 1]);
  assert.deepEqual(pairSum([1, 8, 8], 9), [0, 1]);
});

test("test_negatives_and_zero", () => {
  assert.deepEqual(pairSum([-1, 0, 1], 0), [0, 2]);
  assert.deepEqual(pairSum([0, 0], 0), [0, 1]);
  assert.deepEqual(pairSum([-3, -1, 4], 1), [0, 2]);
});

test("test_does_not_reuse_an_index", () => {
  assert.equal(pairSum([4], 8), null);
  assert.equal(pairSum([4, 2], 8), null);
});

test("earliest left index for a shared right index", () => {
  assert.deepEqual(pairSum([2, 2, 5], 7), [0, 2]);
});
