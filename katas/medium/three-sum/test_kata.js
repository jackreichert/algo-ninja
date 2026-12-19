import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { threeSum } = kata;

void readFileSync;

test("test_examples", () => {
  const raw = [-1, 0, 1, 2, -1, -4];
  assert.deepEqual(threeSum(raw), [[-1, -1, 2], [-1, 0, 1]]);
  assert.deepEqual(raw, [-1, 0, 1, 2, -1, -4]);
  assert.deepEqual(threeSum([]), []);
  assert.deepEqual(threeSum([0, 0, 0]), [[0, 0, 0]]);
  assert.deepEqual(threeSum([0, 0, 0, 0]), [[0, 0, 0]]);
  assert.deepEqual(threeSum([1, 2, 3]), []);
  assert.deepEqual(threeSum([-2, 0, 0, 2, 2]), [[-2, 0, 2]]);
});

test("test_duplicates_collapse", () => {
  assert.deepEqual(threeSum([1, -1, 0, 0, 1, -1]), [[-1, 0, 1]]);
  assert.deepEqual(threeSum([0, 0]), []);
  assert.deepEqual(threeSum([-1, -1, 2]), [[-1, -1, 2]]);
});

test("overlapping triplets with repeated values", () => {
  assert.deepEqual(threeSum([-2, -2, 0, 0, 0, 2, 2]), [[-2, 0, 2], [0, 0, 0]]);
});
