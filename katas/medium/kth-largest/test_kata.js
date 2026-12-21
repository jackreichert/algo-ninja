import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { kthLargest } = kata;

test("examples", () => {
  const values = [3, 2, 1, 5, 6, 4];
  assert.equal(kthLargest(values, 2), 5);
  assert.deepEqual(values, [3, 2, 1, 5, 6, 4]);
  assert.equal(kthLargest(values, 1), 6);
  assert.equal(kthLargest(values, 6), 1);
});

test("examples_1", () => {
  assert.equal(kthLargest([3, 3], 2), 3);
});

test("bounds", () => {
  assert.throws(() => kthLargest([1], 0), Error);
  assert.throws(() => kthLargest([1], 2), Error);
  assert.throws(() => kthLargest([], 1), Error);
});

test("bounds_1", () => {
  assert.equal(kthLargest([4], 1), 4);
});

test("bounds_2", () => {
  assert.equal(kthLargest([5, 1, 5], 3), 1);
});

void readFileSync;

test("last rank includes duplicate minima", () => {
  assert.deepEqual(kthLargest([-2, 0, -2, 1], 4), -2);
});

test("test_public_example_1", () => {
  assert.deepEqual(kthLargest([3, 2, 1, 5, 6, 4], 2), 5);
});

test("test_public_example_2", () => {
  assert.deepEqual(kthLargest([3, 2, 1, 5, 6, 4], 1), 6);
});

test("test_public_example_3", () => {
  assert.deepEqual(kthLargest([3, 2, 1, 5, 6, 4], 6), 1);
});
