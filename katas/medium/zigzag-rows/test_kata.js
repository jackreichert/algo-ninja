import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { loadKata } from "../../../dojo/load_kata.js";

const kataDir = path.dirname(fileURLToPath(import.meta.url));
const { zigzagRows } = await loadKata(kataDir);

test("examples_1", () => {
  assert.deepEqual(zigzagRows([3, [9, null, null], [20, [15, null, null], [7, null, null]]]), [[3], [20, 9], [15, 7]]);
});

test("examples_2", () => {
  assert.deepEqual(zigzagRows(null), []);
});

test("examples_3", () => {
  assert.deepEqual(zigzagRows([1, null, [2, null, [3, null, null]]]), [[1], [2], [3]]);
});

test("second row reverses", () => {
  const root = [1, [2, [4, null, null], [5, null, null]], [3, [6, null, null], [7, null, null]]];
  assert.deepEqual(zigzagRows(root), [[1], [3, 2], [4, 5, 6, 7]]);
});
