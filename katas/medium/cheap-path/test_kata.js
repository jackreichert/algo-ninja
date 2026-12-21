import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { cheapPath } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(cheapPath([[1, 3, 1], [1, 5, 1], [4, 2, 1]]), 7);
});

test("examples_2", () => {
  assert.equal(cheapPath([[2]]), 2);
});

test("edges", () => {
  const grid = [[1, 3, 1], [1, 5, 1], [4, 2, 1]];
  assert.equal(cheapPath(grid), 7);
  assert.deepEqual(grid[1], [1, 5, 1]);
});

test("edges_1", () => {
  assert.equal(cheapPath([[1, 2], [1, 1]]), 3);
});
