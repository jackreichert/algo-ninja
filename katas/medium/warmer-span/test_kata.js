import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { warmerSpan } = kata;

void readFileSync;

test("test_examples_1", () => {
  assert.deepEqual(warmerSpan([73, 74, 75, 71, 69, 72, 76, 73]), [1, 1, 4, 2, 1, 1, 0, 0]);
});

test("test_examples_2", () => {
  assert.deepEqual(warmerSpan([30, 40, 50, 60]), [1, 1, 1, 0]);
});

test("test_examples_3", () => {
  assert.deepEqual(warmerSpan([30, 60, 90]), [1, 1, 0]);
});

test("test_examples_4", () => {
  assert.deepEqual(warmerSpan([]), []);
});

test("test_equals_do_not_count_as_warmer_1", () => {
  assert.deepEqual(warmerSpan([5, 5, 5]), [0, 0, 0]);
});

test("test_equals_do_not_count_as_warmer_2", () => {
  assert.deepEqual(warmerSpan([5, 4, 5]), [0, 1, 0]);
});

test("test_decreasing_and_single_1", () => {
  assert.deepEqual(warmerSpan([9, 8, 7]), [0, 0, 0]);
});

test("test_decreasing_and_single_2", () => {
  assert.deepEqual(warmerSpan([1]), [0]);
});

test("test_decreasing_and_single_3", () => {
  assert.deepEqual(warmerSpan([-2, -2, -1]), [2, 1, 0]);
});

test("test_later_jump", () => {
  assert.deepEqual(warmerSpan([70, 69, 68, 71]), [3, 2, 1, 0]);
});

test("equal peaks wait for a higher day", () => {
  assert.deepEqual(warmerSpan([8, 6, 8, 8, 9]), [4, 1, 2, 1, 0]);
});
