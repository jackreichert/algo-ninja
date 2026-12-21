import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { twinMedian } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(twinMedian([1, 3], [2]), 2);
});

test("examples_2", () => {
  assert.equal(twinMedian([1, 2], [3, 4]), 2.5);
});

test("examples_3", () => {
  assert.equal(twinMedian([], [1]), 1);
});

test("duplicates_average", () => {
  const left = [1, 2];
  const right = [1, 2];
  assert.equal(twinMedian(left, right), 1.5);
  assert.deepEqual(left, [1, 2]);
  assert.deepEqual(right, [1, 2]);
});

test("duplicates_average_1", () => {
  assert.equal(twinMedian([], [1, 2]), 1.5);
});

test("duplicates_average_2", () => {
  assert.equal(twinMedian([1], [-2, -1, 3]), 0);
});

test("duplicates_average_3", () => {
  assert.equal(twinMedian([-2, -1], []), -1.5);
});
