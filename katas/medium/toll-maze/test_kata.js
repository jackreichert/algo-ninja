import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { tollMaze } = await loadKata(kataDir);

test("examples_1", () => {
  assert.equal(tollMaze([[0, 1], [1, 0]]), 1);
});

test("examples_2", () => {
  assert.equal(tollMaze([[1]]), 1);
});

test("examples_3", () => {
  assert.equal(tollMaze([[0, 0, 0], [1, 1, 0]]), 0);
});

test("start cell still counts_1", () => {
  assert.equal(tollMaze([[1, 1, 1], [0, 0, 0]]), 1);
});

test("start cell still counts_2", () => {
  assert.equal(tollMaze([[0]]), 0);
});
