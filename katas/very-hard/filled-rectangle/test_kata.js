import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { filledRectangle } = await loadKata(kataDir);

test("examples", () => {
  const grid = [
    ["1", "0", "1", "0", "0"],
    ["1", "0", "1", "1", "1"],
    ["1", "1", "1", "1", "1"],
    ["1", "0", "0", "1", "0"],
  ];
  assert.equal(filledRectangle(grid), 6);

  assert.deepEqual(grid[2], ["1", "1", "1", "1", "1"]);
});

test("examples_1", () => {
  assert.equal(filledRectangle([["0"]]), 0);
});

test("examples_2", () => {
  assert.equal(filledRectangle([["1", "1"], ["1", "1"]]), 4);
});

test("edges_1", () => {
  assert.equal(filledRectangle([]), 0);
});

test("edges_2", () => {
  assert.equal(filledRectangle([["1", "0"], ["1", "0"]]), 2);
});

test("edges_3", () => {
  assert.equal(filledRectangle([["1", "1", "1"]]), 3);
});

test("test_public_example_1", () => {
  assert.deepEqual(filledRectangle([["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]), 6);
});
