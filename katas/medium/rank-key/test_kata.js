import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { rankKey } = await loadKata(kataDir);

test("examples", () => {
  const tree = [3, [1, null, [2, null, null]], [4, null, null]];
  assert.equal(rankKey(tree, 1), 1);
  assert.equal(rankKey(tree, 3), 3);
  assert.equal(tree[0], 3);
});

test("later_ranks", () => {
  const tree = [3, [1, null, [2, null, null]], [4, null, null]];
  assert.equal(rankKey(tree, 2), 2);
  assert.equal(rankKey(tree, 4), 4);
});

test("later_ranks_1", () => {
  assert.equal(rankKey([8, null, null], 1), 8);
});

test("test_public_example_1", () => {
  assert.deepEqual(rankKey([3, [1, null, [2, null, null]], [4, null, null]], 1), 1);
});

test("test_public_example_2", () => {
  assert.deepEqual(rankKey([3, [1, null, [2, null, null]], [4, null, null]], 3), 3);
});
