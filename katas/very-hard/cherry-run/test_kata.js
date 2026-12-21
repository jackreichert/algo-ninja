import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { cherryRun } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(cherryRun([[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]), 24);
});

test("examples_2", () => {
  assert.equal(cherryRun([[3, 1, 1], [2, 5, 1], [1, 5, 1], [2, 1, 1]]), 20);
});

test("examples_3", () => {
  assert.equal(cherryRun([[1]]), 1);
});

test("examples_4", () => {
  assert.equal(cherryRun([[1, 1], [1, 1]]), 4);
});

test("one column counts a shared cell once", () => {
  const grid = [[1], [2], [3]];
  assert.equal(cherryRun(grid), 6);
  assert.deepEqual(grid, [[1], [2], [3]]);
});

test("one column counts a shared cell once_1", () => {
  assert.equal(cherryRun([[1, 0, 0, 3], [0, 0, 0, 3], [0, 0, 3, 3], [9, 0, 3, 3]]), 22);
});
