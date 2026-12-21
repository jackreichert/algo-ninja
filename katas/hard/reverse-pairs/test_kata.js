import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { reversePairs } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(reversePairs([1, 3, 2, 3, 1]), 2);
});

test("examples_2", () => {
  assert.equal(reversePairs([2, 4, 3, 5, 1]), 3);
});

test("examples_3", () => {
  assert.equal(reversePairs([]), 0);
});

test("exact_double_does_not_count", () => {
  const values = [4, 2];
  assert.equal(reversePairs(values), 0);
  assert.deepEqual(values, [4, 2]);
});

test("exact_double_does_not_count_1", () => {
  assert.equal(reversePairs([5, 2]), 1);
});

test("exact_double_does_not_count_2", () => {
  assert.equal(reversePairs([-5, -3]), 1);
});

test("exact_double_does_not_count_3", () => {
  assert.equal(reversePairs([2147483647, -2147483648]), 1);
});
