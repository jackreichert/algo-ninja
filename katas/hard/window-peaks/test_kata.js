import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { windowPeaks } = kata;

test("examples_1", () => {
  assert.deepEqual(windowPeaks([2, 1, 4, 3], 2), [2, 4, 4]);
});

test("examples_2", () => {
  assert.deepEqual(windowPeaks([4], 1), [4]);
});

test("examples_3", () => {
  assert.deepEqual(windowPeaks([1, 3, 2], 3), [3]);
});

test("equals and descents_1", () => {
  assert.deepEqual(windowPeaks([5, 5, 5], 2), [5, 5]);
});

test("equals and descents_2", () => {
  assert.deepEqual(windowPeaks([9, 1, 2, 8], 3), [9, 8]);
});

test("bad window", () => {
  assert.throws(() => windowPeaks([1, 2], 0), Error);
  assert.throws(() => windowPeaks([1], 2), Error);
});
