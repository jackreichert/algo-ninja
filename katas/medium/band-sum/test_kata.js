import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { bandSum } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(bandSum([1, 1, 1], 2), 2);
});

test("examples_2", () => {
  assert.equal(bandSum([1, 2, 3], 3), 2);
});

test("examples_3", () => {
  assert.equal(bandSum([], 0), 0);
});

test("negatives_can_rejoin", () => {
  const values = [1, -1, 1];
  assert.equal(bandSum(values, 1), 3);
  assert.deepEqual(values, [1, -1, 1]);
});

test("negatives_can_rejoin_1", () => {
  assert.equal(bandSum([0], 0), 1);
});
