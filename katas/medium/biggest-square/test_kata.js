import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { biggestSquare } = await loadKata(kataDir);

test("examples", () => {
  const grid = [
    ["1", "0", "1", "0", "0"],
    ["1", "0", "1", "1", "1"],
    ["1", "1", "1", "1", "1"],
    ["1", "0", "0", "1", "0"],
  ];
  assert.equal(biggestSquare(grid), 4);

  assert.deepEqual(grid[0], ["1", "0", "1", "0", "0"]);
});

test("examples_1", () => {
  assert.equal(biggestSquare([["0"]]), 0);
});

test("examples_2", () => {
  assert.equal(biggestSquare([["1"]]), 1);
});

test("edges_1", () => {
  assert.equal(biggestSquare([]), 0);
});

test("edges_2", () => {
  assert.equal(biggestSquare([["1", "1"], ["1", "1"]]), 4);
});

test("edges_3", () => {
  assert.equal(biggestSquare([["1", "1", "1"], ["1", "1", "1"]]), 4);
});

test("test_public_example_1", () => {
  assert.deepEqual(biggestSquare([["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]), 4);
});
