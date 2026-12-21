import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { gasLoop } = await loadKata(kataDir);

test("examples", () => {
  const gas = [1, 2, 3, 4, 5];
  const cost = [3, 4, 5, 1, 2];
  assert.equal(gasLoop(gas, cost), 3);
  assert.deepEqual(gas, [1, 2, 3, 4, 5]);
  assert.deepEqual(cost, [3, 4, 5, 1, 2]);
});

test("examples_1", () => {
  assert.equal(gasLoop([2, 3, 4], [3, 4, 3]), -1);
});

test("examples_2", () => {
  assert.equal(gasLoop([5], [4]), 0);
});

test("examples_3", () => {
  assert.equal(gasLoop([1, 1], [1, 1]), 0);
});

test("edges_1", () => {
  assert.equal(gasLoop([1], [2]), -1);
});

test("edges_2", () => {
  assert.equal(gasLoop([5, 1, 2, 3, 4], [4, 4, 1, 5, 1]), 4);
});

test("test_public_example_1", () => {
  assert.deepEqual(gasLoop([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]), 3);
});
