import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { sealedRegion } = await loadKata(kataDir);

test("examples", () => {
  const frame = [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]];
  assert.deepEqual(sealedRegion(frame), [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]);
  assert.equal(frame[1][1], "O");
});

test("examples_1", () => {
  assert.deepEqual(sealedRegion([["O"]]), [["O"]]);
});

test("inner block is sealed", () => {
  const grid = [["X", "X", "X", "X"], ["X", "O", "O", "X"], ["X", "O", "O", "X"], ["X", "X", "X", "X"]];
  assert.deepEqual(sealedRegion(grid), [["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"], ["X", "X", "X", "X"]]);
  const diagonal = [["O", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]];
  assert.deepEqual(sealedRegion(diagonal), [["O", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]);
  assert.equal(diagonal[1][1], "O");
});

test("inner block is sealed_1", () => {
  assert.deepEqual(sealedRegion([["X", "O"], ["O", "X"]]), [["X", "O"], ["O", "X"]]);
});

test("test_public_example_1", () => {
  assert.deepEqual(sealedRegion([["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]]), [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]);
});
