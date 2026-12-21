import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { gateTimes } = await loadKata(kataDir);

test("examples", () => {
  const grid = [[-1, 0, -2], [-1, -1, -1]];
  assert.deepEqual(gateTimes(grid), [[1, 0, -2], [2, 1, 2]]);
  assert.equal(grid[0][0], -1);
});

test("examples_1", () => {
  assert.deepEqual(gateTimes([[-2]]), [[-2]]);
});

test("wall blocks the gate_1", () => {
  assert.deepEqual(gateTimes([[-1, -2, 0]]), [[-1, -2, 0]]);
});

test("wall blocks the gate_2", () => {
  assert.deepEqual(gateTimes([[0, -1, 0]]), [[0, 1, 0]]);
});

test("test_public_example_1", () => {
  assert.deepEqual(gateTimes([[-1, 0, -2], [-1, -1, -1]]), [[1, 0, -2], [2, 1, 2]]);
});
