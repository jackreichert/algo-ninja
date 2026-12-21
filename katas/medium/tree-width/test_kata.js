import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { treeWidth } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(treeWidth([1, [2, [4, null, null], [5, null, null]], [3, null, null]]), 3);
});

test("examples_2", () => {
  assert.equal(treeWidth(null), 0);
});

test("examples_3", () => {
  assert.equal(treeWidth([1, null, null]), 0);
});

test("bend below the root", () => {
  const root = [1, [2, [3, [5, null, null], null], [4, null, [6, null, null]]], null];
  assert.equal(treeWidth(root), 4);
});

test("bend below the root_1", () => {
  assert.equal(treeWidth([1, null, [2, null, [3, null, null]]]), 2);
});
