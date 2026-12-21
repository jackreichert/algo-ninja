import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { zeroRows } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(zeroRows([[1, 1, 1], [1, 0, 1], [1, 1, 1]]), [[1, 0, 1], [0, 0, 0], [1, 0, 1]]);
});

test("examples_2", () => {
  assert.deepEqual(zeroRows([[0, 1]]), [[0, 0]]);
});

test("examples_3", () => {
  assert.deepEqual(zeroRows([]), []);
});

test("leaves_the_grid_unchanged", () => {
  const grid = [[1, 0], [1, 1]];
  assert.deepEqual(zeroRows(grid), [[0, 0], [1, 0]]);
  assert.deepEqual(grid, [[1, 0], [1, 1]]);
});

test("two_zeros_and_a_value_other_than_one", () => {
  const grid = [[2, 0], [3, 4]];
  assert.deepEqual(zeroRows(grid), [[0, 0], [3, 0]]);
  assert.deepEqual(grid, [[2, 0], [3, 4]]);
});

test("two_zeros_and_a_value_other_than_one_1", () => {
  assert.deepEqual(zeroRows([[0, 1, 1], [1, 1, 0]]), [[0, 0, 0], [0, 0, 0]]);
});
