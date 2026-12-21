import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { orderings } = await loadKata(kataDir);

test("examples", () => {
  assert.deepEqual(orderings([1, 2, 3]), [
    [1, 2, 3],
    [1, 3, 2],
    [2, 1, 3],
    [2, 3, 1],
    [3, 1, 2],
    [3, 2, 1],
  ]);
});

test("examples_1", () => {
  assert.deepEqual(orderings([]), [[]]);
});

test("examples_2", () => {
  assert.deepEqual(orderings([1]), [[1]]);
});

test("examples_3", () => {
  assert.deepEqual(orderings([1, 2]), [[1, 2], [2, 1]]);
});

test("input order and copies", () => {
  const values = [3, 1, 2];
  const result = orderings(values);
  assert.deepEqual(values, [3, 1, 2]);
  assert.deepEqual(result, [
    [3, 1, 2],
    [3, 2, 1],
    [1, 3, 2],
    [1, 2, 3],
    [2, 3, 1],
    [2, 1, 3],
  ]);
  assert.notEqual(result[0], values);
  assert.throws(() => orderings([1, 1]), Error);
  assert.throws(() => orderings([2, 1, 2]), Error);
});

test("test_public_example_4", () => {
  assert.deepEqual(orderings([8, 3]), [[8, 3], [3, 8]]);
});

test("test_public_example_6", () => {
  assert.deepEqual(orderings([3, 1, 2]), [[3, 1, 2], [3, 2, 1], [1, 3, 2], [1, 2, 3], [2, 3, 1], [2, 1, 3]]);
});
