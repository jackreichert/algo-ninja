import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);
const { powerSet } = kata;

test("examples", () => {
  const raw = [1, 2];
  assert.deepEqual(powerSet(raw), [[1, 2], [1], [2], []]);
  assert.deepEqual(raw, [1, 2]);
});

test("examples_1", () => {
  assert.deepEqual(powerSet([1]), [[1], []]);
});

test("examples_2", () => {
  assert.deepEqual(powerSet([]), [[]]);
});

test("three and distinct lists", () => {
  const groups = powerSet([1, 2, 3]);
  assert.deepEqual(groups, [
    [1, 2, 3],
    [1, 2],
    [1, 3],
    [1],
    [2, 3],
    [2],
    [3],
    [],
  ]);
  assert.equal(new Set(groups).size, groups.length);
});

void readFileSync;

test("retain unsorted input order", () => {
  assert.deepEqual(powerSet([4, -1]), [[4, -1], [4], [-1], []]);
});

test("test_public_example_1", () => {
  assert.deepEqual(powerSet([1, 2]), [[1, 2], [1], [2], []]);
});

test("test_public_example_5", () => {
  assert.deepEqual(powerSet([1, 2, 3]), [[1, 2, 3], [1, 2], [1, 3], [1], [2, 3], [2], [3], []]);
});
