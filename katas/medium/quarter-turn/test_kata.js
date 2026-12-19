import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const kata = await loadKata(kataDir);

const { quarterTurn } = kata;

test("examples", () => {
  assert.deepEqual(quarterTurn([[1, 2], [3, 4]]), [[3, 1], [4, 2]]);
  assert.deepEqual(quarterTurn([[5]]), [[5]]);
  assert.deepEqual(quarterTurn([]), []);
});

test("three and untouched", () => {
  const original = [[8, 1, 6], [3, 5, 7], [4, 9, 2]];
  assert.deepEqual(quarterTurn(original), [[4, 3, 8], [9, 5, 1], [2, 7, 6]]);
  assert.deepEqual(original, [[8, 1, 6], [3, 5, 7], [4, 9, 2]]);
});

test("not square", () => {
  assert.throws(() => quarterTurn([[1, 2, 3], [4, 5, 6]]), Error);
});
