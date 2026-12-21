import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { allPairs } = await loadKata(kataDir);

test("examples", () => {
  const grid = [[0, 3, null], [null, 0, 1], [null, null, 0]];
  assert.deepEqual(allPairs(grid), [[0, 3, 4], [null, 0, 1], [null, null, 0]]);
  assert.equal(grid[0][2], null);
});

test("negative_edge", () => {
  const grid = [[0, 1, null], [null, 0, -2], [4, null, 0]];
  assert.deepEqual(allPairs(grid), [[0, 1, -1], [2, 0, -2], [4, 5, 0]]);
  assert.equal(grid[1][0], null);
});

test("test_public_example_1", () => {
  assert.deepEqual(allPairs([[0, 3, null], [null, 0, 1], [null, null, 0]]), [[0, 3, 4], [null, 0, 1], [null, null, 0]]);
});
