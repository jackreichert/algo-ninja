import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { dungeonPath } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(dungeonPath([[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]), 7);
});

test("examples_2", () => {
  assert.equal(dungeonPath([[0]]), 1);
});

test("edges", () => {
  const grid = [[0]];
  assert.equal(dungeonPath(grid), 1);
  assert.deepEqual(grid, [[0]]);
});

test("edges_1", () => {
  assert.equal(dungeonPath([[-3]]), 4);
});

test("edges_2", () => {
  assert.equal(dungeonPath([[5]]), 1);
});

test("edges_3", () => {
  assert.equal(dungeonPath([[-2, -3, 3]]), 6);
});
