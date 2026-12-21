import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { spliceBlock } = kata;

test("examples_1", () => {
  assert.deepEqual(spliceBlock([[1, 4], [8, 10]], [3, 9]), [[1, 10]]);
});

test("examples_2", () => {
  assert.deepEqual(spliceBlock([[1, 2], [5, 6]], [9, 10]), [[1, 2], [5, 6], [9, 10]]);
});

test("examples_3", () => {
  assert.deepEqual(spliceBlock([], [1, 2]), [[1, 2]]);
});

test("leaves input unchanged", () => {
  const original = [[1, 2]];
  spliceBlock(original, [4, 5]);
  assert.deepEqual(original, [[1, 2]]);
});

test("touch and front_1", () => {
  assert.deepEqual(spliceBlock([[1, 2], [4, 5]], [2, 4]), [[1, 5]]);
});

test("touch and front_2", () => {
  assert.deepEqual(spliceBlock([[3, 4]], [1, 2]), [[1, 2], [3, 4]]);
});

test("bad block", () => {
  assert.throws(() => spliceBlock([[1, 0]], [2, 3]), Error);
});
