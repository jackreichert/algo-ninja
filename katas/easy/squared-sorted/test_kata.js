import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { squaredSorted } = kata;

test("test_examples_1", () => {
  assert.deepEqual(squaredSorted([-4, -1, 0, 3, 10]), [0, 1, 9, 16, 100]);
});

test("test_examples_2", () => {
  assert.deepEqual(squaredSorted([-7, -3, 2, 3, 11]), [4, 9, 9, 49, 121]);
});

test("test_examples_3", () => {
  assert.deepEqual(squaredSorted([]), []);
});

test("test_signs_and_ties", () => {
  const original = [-3, -1, 2];
  assert.deepEqual(squaredSorted(original), [1, 4, 9]);
  assert.deepEqual(original, [-3, -1, 2]);
});

test("test_signs_and_ties_1", () => {
  assert.deepEqual(squaredSorted([-2, -1, 0, 1, 2]), [0, 1, 1, 4, 4]);
});

test("test_signs_and_ties_2", () => {
  assert.deepEqual(squaredSorted([1, 2, 3]), [1, 4, 9]);
});

test("test_signs_and_ties_3", () => {
  assert.deepEqual(squaredSorted([-5, -4, -1]), [1, 16, 25]);
});
test("opposite signs and repeated zeros", () => {
  assert.deepEqual(squaredSorted([-4, -2, 0, 0, 2, 4]), [0, 0, 4, 4, 16, 16]);
});
