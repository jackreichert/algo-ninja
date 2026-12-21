import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { productRun } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(productRun([2, 3, -2, 4]), 6);
});

test("examples_2", () => {
  assert.equal(productRun([-2, 0, -1]), 0);
});

test("examples_3", () => {
  assert.equal(productRun([-2]), -2);
});

test("two_negatives", () => {
  const values = [-2, 3, -4];
  assert.equal(productRun(values), 24);
  assert.deepEqual(values, [-2, 3, -4]);
});

test("a_later_slice_beats_the_prefix", () => {
  const values = [2, -5, 3];
  assert.equal(productRun(values), 3);
  assert.deepEqual(values, [2, -5, 3]);
});

test("a_later_slice_beats_the_prefix_1", () => {
  assert.equal(productRun([0, 2]), 2);
});
