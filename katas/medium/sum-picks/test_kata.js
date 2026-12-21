import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sumPicks } = await loadKata(kataDir);

test("examples", () => {
  const coins = [7, 2, 3, 6];
  assert.deepEqual(sumPicks(coins, 7), [[2, 2, 3], [7]]);
  assert.deepEqual(coins, [7, 2, 3, 6]);
});

test("examples_1", () => {
  assert.deepEqual(sumPicks([2, 3, 6, 7], 7), [[2, 2, 3], [7]]);
});

test("examples_2", () => {
  assert.deepEqual(sumPicks([2], 1), []);
});

test("examples_3", () => {
  assert.deepEqual(sumPicks([2], 0), [[]]);
});

test("edges_1", () => {
  assert.deepEqual(sumPicks([2, 3, 5], 8), [[2, 2, 2, 2], [2, 3, 3], [3, 5]]);
});

test("edges_2", () => {
  assert.deepEqual(sumPicks([], 0), [[]]);
});

test("test_public_example_3", () => {
  assert.deepEqual(sumPicks([7, 2, 3, 6], 7), [[2, 2, 3], [7]]);
});
