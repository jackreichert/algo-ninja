import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { dungeonPath } = await loadKata(kataDir);

test("examples", () => {
  assert.equal(dungeonPath([[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]), 7);
  assert.equal(dungeonPath([[0]]), 1);
});

test("edges", () => {
  assert.equal(dungeonPath([[-3]]), 4);
  assert.equal(dungeonPath([[5]]), 1);
  assert.equal(dungeonPath([[-2, -3, 3]]), 6);
  const grid = [[0]];
  assert.equal(dungeonPath(grid), 1);
  assert.deepEqual(grid, [[0]]);
});
