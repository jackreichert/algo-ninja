import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { rotatedSearch } = kata;

void readFileSync;

test("test_examples", () => {
  assert.equal(rotatedSearch([4, 5, 6, 7, 0, 1, 2], 0), 4);
  assert.equal(rotatedSearch([4, 5, 6, 7, 0, 1, 2], 3), -1);
  assert.equal(rotatedSearch([1, 2, 3, 4], 3), 2);
  assert.equal(rotatedSearch([3, 1], 1), 1);
  assert.equal(rotatedSearch([], 1), -1);
});

test("test_ends_pivot_and_missing", () => {
  const versions = [4, 5, 6, 7, 0, 1, 2];
  assert.equal(rotatedSearch(versions, 4), 0);
  assert.equal(rotatedSearch(versions, 2), 6);
  assert.equal(rotatedSearch(versions, 7), 3);
  assert.equal(rotatedSearch([6, 7, 1, 2, 3, 4, 5], 7), 1);
  assert.equal(rotatedSearch([1], 1), 0);
  assert.equal(rotatedSearch([1], 2), -1);
  assert.equal(rotatedSearch([2, 1], 2), 0);
});

test("test_not_rotated", () => {
  assert.equal(rotatedSearch([1, 3, 5, 7], 1), 0);
  assert.equal(rotatedSearch([1, 3, 5, 7], 8), -1);
});

test("pivot at final index", () => {
  assert.deepEqual(rotatedSearch([2, 3, 4, 5, 1], 1), 4);
});
