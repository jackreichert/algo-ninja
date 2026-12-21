import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { lifeStep } = await loadKata(kataDir);

test("example", () => {
  assert.deepEqual(
    lifeStep([[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]),
    [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]],
  );
});

test("lone_cell_dies", () => {
  const board = [[1]];
  assert.deepEqual(lifeStep(board), [[0]]);
  assert.deepEqual(board, [[1]]);
});

test("lone_cell_dies_1", () => {
  assert.deepEqual(lifeStep([[1, 1], [1, 1]]), [[1, 1], [1, 1]]);
});

test("lone_cell_dies_2", () => {
  assert.deepEqual(lifeStep([]), []);
});

test("four_neighbors_dies", () => {
  const board = [[1, 1, 1], [1, 1, 1]];
  assert.deepEqual(lifeStep(board), [[1, 0, 1], [1, 0, 1]]);
  assert.deepEqual(board, [[1, 1, 1], [1, 1, 1]]);
});
