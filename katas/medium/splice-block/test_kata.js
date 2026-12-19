import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { spliceBlock } = kata;

test("examples", () => {
  assert.deepEqual(spliceBlock([[1, 4], [8, 10]], [3, 9]), [[1, 10]]);
  assert.deepEqual(spliceBlock([[1, 2], [5, 6]], [9, 10]), [[1, 2], [5, 6], [9, 10]]);
  assert.deepEqual(spliceBlock([], [1, 2]), [[1, 2]]);
});

test("touch and front", () => {
  assert.deepEqual(spliceBlock([[1, 2], [4, 5]], [2, 4]), [[1, 5]]);
  assert.deepEqual(spliceBlock([[3, 4]], [1, 2]), [[1, 2], [3, 4]]);
});

test("bad block", () => {
  assert.throws(() => spliceBlock([[1, 0]], [2, 3]), Error);
});
