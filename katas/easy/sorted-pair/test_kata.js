import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sortedPair } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(sortedPair([1, 2, 4, 6], 6), [1, 2]);
});

test("examples_2", () => {
  assert.deepEqual(sortedPair([1, 2, 3, 3], 4), [0, 3]);
});

test("examples_3", () => {
  assert.deepEqual(sortedPair([1, 1, 2], 2), [0, 1]);
});

test("examples_4", () => {
  assert.equal(sortedPair([1, 2, 3], 7), null);
});

test("examples_5", () => {
  assert.equal(sortedPair([], 0), null);
});

test("examples_6", () => {
  assert.equal(sortedPair([5], 10), null);
});

test("leaves the list unchanged", () => {
  const values = [1, 2, 3, 3];
  assert.deepEqual(sortedPair(values, 4), [0, 3]);
  assert.deepEqual(values, [1, 2, 3, 3]);
});
