import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { blockedPaths } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(blockedPaths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), 2);
  assert.equal(blockedPaths([[1]]), 0);
  assert.equal(blockedPaths([[0]]), 1);
});

test("edges", () => {
  assert.equal(blockedPaths([[0, 1]]), 0);
  assert.equal(blockedPaths([[0, 1], [1, 0]]), 0);
  const grid = [[0, 0], [0, 0]];
  assert.equal(blockedPaths(grid), 2);
  assert.deepEqual(grid, [[0, 0], [0, 0]]);
});
