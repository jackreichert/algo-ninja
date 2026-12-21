import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { dropKey } = await loadKata(kataDir);

test("examples", () => {
  const tree = [5, [3, [2, null, null], [4, null, null]], [6, null, [7, null, null]]];
  assert.deepEqual(dropKey(tree, 3), [5, [4, [2, null, null], null], [6, null, [7, null, null]]]);
  assert.equal(tree[1][0], 3);
});

test("examples_1", () => {
  assert.deepEqual(dropKey([1, null, null], 9), [1, null, null]);
});

test("examples_2", () => {
  assert.deepEqual(dropKey([1, null, [2, null, null]], 1), [2, null, null]);
});

test("successor is deeper", () => {
  const tree = [5, [2, null, null], [8, [6, null, [7, null, null]], null]];
  assert.deepEqual(dropKey(tree, 5), [6, [2, null, null], [8, [7, null, null], null]]);
});

test("successor is deeper_1", () => {
  assert.equal(dropKey(null, 1), null);
});

test("test_public_example_1", () => {
  assert.deepEqual(dropKey([5, [3, [2, null, null], [4, null, null]], [6, null, [7, null, null]]], 3), [5, [4, [2, null, null], null], [6, null, [7, null, null]]]);
});
