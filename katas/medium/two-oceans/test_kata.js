import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { twoOceans } = await loadKata(kataDir);

test("examples", () => {
  const heights = [
    [1, 2, 2, 3, 5],
    [3, 2, 3, 4, 4],
    [2, 4, 5, 3, 1],
    [6, 7, 1, 4, 5],
    [5, 1, 1, 2, 4],
  ];
  assert.deepEqual(twoOceans(heights), [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]);
  assert.equal(heights[0][0], 1);
});

test("examples_1", () => {
  assert.deepEqual(twoOceans([[1]]), [[0, 0]]);
});

test("edges_1", () => {
  assert.deepEqual(twoOceans([[1, 2]]), [[0, 0], [0, 1]]);
});

test("edges_2", () => {
  assert.deepEqual(twoOceans([[1], [2]]), [[0, 0], [1, 0]]);
});

test("test_public_example_1", () => {
  assert.deepEqual(twoOceans([[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]), [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]);
});
