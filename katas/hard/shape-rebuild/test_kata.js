import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { shapeRebuild } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(shapeRebuild([3, 9, 20, 15, 7], [9, 3, 15, 20, 7]), [3, [9, null, null], [20, [15, null, null], [7, null, null]]]);
});

test("examples_2", () => {
  assert.equal(shapeRebuild([], []), null);
});

test("one child_1", () => {
  assert.deepEqual(shapeRebuild([1], [1]), [1, null, null]);
});

test("one child_2", () => {
  assert.deepEqual(shapeRebuild([1, 2], [1, 2]), [1, null, [2, null, null]]);
});

test("one child_3", () => {
  assert.deepEqual(shapeRebuild([1, 2], [2, 1]), [1, [2, null, null], null]);
});
